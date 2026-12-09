import { inspect } from "node:util";
import { DrizzleQueryError } from "drizzle-orm/errors";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => {
  const onConflictDoNothing = vi.fn();
  const values = vi.fn(() => ({ onConflictDoNothing }));
  const insert = vi.fn(() => ({ values }));
  const ensureRuntimeTables = vi.fn();
  return { insert, values, onConflictDoNothing, ensureRuntimeTables };
});

vi.mock("@/db", () => ({ db: { insert: mocks.insert } }));
vi.mock("@/db/seed", () => ({ ensureRuntimeTables: mocks.ensureRuntimeTables }));

import { POST } from "@/app/api/subscribe/route";

const SUCCESS_MESSAGE =
  "Pronto! Você entrou na lista do Rea Brasil LB. Sem spam: só prompts e construções novas.";

const globalForLimiter = globalThis as typeof globalThis & { __reaBrasilRateBuckets?: Map<string, unknown> };

let ipCounter = 0;

function subscribeRequest(body: unknown, ip = `203.0.113.${++ipCounter}`) {
  return new Request("http://localhost/api/subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-forwarded-for": ip },
    body: JSON.stringify(body),
  });
}

describe("POST /api/subscribe", () => {
  beforeEach(() => {
    globalForLimiter.__reaBrasilRateBuckets?.clear();
    mocks.insert.mockClear();
    mocks.values.mockClear();
    mocks.onConflictDoNothing.mockReset().mockResolvedValue(undefined);
    mocks.ensureRuntimeTables.mockReset().mockResolvedValue(undefined);
  });

  it("honeypot preenchido responde sucesso sem gravar no banco", async () => {
    const response = await POST(subscribeRequest({ email: "nao-e-email", website: "http://spam.example" }));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ message: SUCCESS_MESSAGE });
    expect(mocks.insert).not.toHaveBeenCalled();
    expect(mocks.ensureRuntimeTables).not.toHaveBeenCalled();
  });

  it("recusa e-mail inválido com 400", async () => {
    const response = await POST(subscribeRequest({ email: "sem-arroba" }));

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: "Informe um e-mail válido." });
    expect(mocks.insert).not.toHaveBeenCalled();
  });

  it("normaliza o e-mail (trim e minúsculas) antes de gravar", async () => {
    const response = await POST(subscribeRequest({ email: "  Foo@Example.COM " }));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ message: SUCCESS_MESSAGE });
    expect(mocks.ensureRuntimeTables).toHaveBeenCalledTimes(1);
    expect(mocks.insert).toHaveBeenCalledTimes(1);
    expect(mocks.values).toHaveBeenCalledWith({ email: "foo@example.com" });
    expect(mocks.onConflictDoNothing).toHaveBeenCalledTimes(1);
  });

  it("falha no banco devolve 500 e registra o erro sem expor o e-mail", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    // Erro real do Drizzle 0.45: a mensagem inclui "params: <email>".
    const cause = Object.assign(new Error("connect ECONNREFUSED 127.0.0.1:5432"), { code: "ECONNREFUSED" });
    const failure = new DrizzleQueryError(
      'insert into "subscribers" ("email") values ($1) on conflict do nothing',
      ["pessoa@example.com"],
      cause,
    );
    expect(failure.message).toContain("pessoa@example.com");
    mocks.onConflictDoNothing.mockRejectedValue(failure);

    const response = await POST(subscribeRequest({ email: "pessoa@example.com" }));

    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({
      error: "Não conseguimos salvar seu e-mail agora. Tente novamente.",
    });
    expect(error).toHaveBeenCalledTimes(1);
    expect(error.mock.calls[0][0]).toBe("[api/subscribe] falha ao salvar inscrição");
    // O log ainda ajuda no diagnóstico: tipo do erro, SQL com placeholder e código da causa.
    expect(error.mock.calls[0][1]).toEqual({
      name: "DrizzleQueryError",
      query: 'insert into "subscribers" ("email") values ($1) on conflict do nothing',
      cause: { name: "Error", message: "connect ECONNREFUSED 127.0.0.1:5432", code: "ECONNREFUSED", cause: undefined },
    });
    // inspect percorre objetos, causas aninhadas e stacks, então pega o e-mail em qualquer lugar do log.
    expect(inspect(error.mock.calls[0], { depth: null })).not.toContain("pessoa@example.com");
  });

  it("bloqueia a 7ª tentativa do mesmo IP com 429 e Retry-After", async () => {
    const ip = "198.51.100.7";
    for (let i = 0; i < 6; i += 1) {
      const response = await POST(subscribeRequest({ email: `pessoa${i}@example.com` }, ip));
      expect(response.status).toBe(200);
    }

    const blocked = await POST(subscribeRequest({ email: "pessoa7@example.com" }, ip));

    expect(blocked.status).toBe(429);
    expect(await blocked.json()).toEqual({ error: "Muitas tentativas seguidas. Aguarde alguns instantes." });
    expect(Number(blocked.headers.get("Retry-After"))).toBeGreaterThanOrEqual(1);
    expect(mocks.insert).toHaveBeenCalledTimes(6);
  });
});
