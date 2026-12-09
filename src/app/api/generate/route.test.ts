import { inspect } from "node:util";
import { DrizzleQueryError } from "drizzle-orm/errors";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  generatePromptWithAi: vi.fn(),
  getPromptBySlug: vi.fn(),
  insert: vi.fn(),
  ensureRuntimeTables: vi.fn(),
}));

vi.mock("@/db", () => ({ db: { insert: mocks.insert } }));
vi.mock("@/db/seed", () => ({ ensureRuntimeTables: mocks.ensureRuntimeTables }));
vi.mock("@/lib/data", () => ({ getPromptBySlug: mocks.getPromptBySlug }));
vi.mock("@/lib/ai", () => ({ generatePromptWithAi: mocks.generatePromptWithAi }));
// Mantém o gerador real, mas espiona a entrada para conferir os valores padrão do schema.
vi.mock("@/lib/prompt-builder", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/prompt-builder")>();
  return { ...actual, buildPersonalizedPrompt: vi.fn(actual.buildPersonalizedPrompt) };
});

import { POST } from "@/app/api/generate/route";
import { buildPersonalizedPrompt } from "@/lib/prompt-builder";

const globalForLimiter = globalThis as typeof globalThis & { __reaBrasilRateBuckets?: Map<string, unknown> };

let ipCounter = 0;

function generateRequest(body: string, ip = `192.0.2.${++ipCounter}`) {
  return new Request("http://localhost/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-forwarded-for": ip },
    body,
  });
}

function insertChain(returning: () => Promise<unknown>) {
  const values = vi.fn(() => ({ returning: vi.fn(returning) }));
  mocks.insert.mockImplementation(() => ({ values }));
  return values;
}

async function expectError(body: unknown, message: string, { raw = false } = {}) {
  const response = await POST(generateRequest(raw ? String(body) : JSON.stringify(body)));
  expect(response.status).toBe(400);
  expect(await response.json()).toEqual({ error: message });
  expect(mocks.generatePromptWithAi).not.toHaveBeenCalled();
}

describe("POST /api/generate", () => {
  beforeEach(() => {
    delete process.env.DATABASE_URL;
    globalForLimiter.__reaBrasilRateBuckets?.clear();
    mocks.generatePromptWithAi.mockReset().mockImplementation(async ({ base }: { base: string }) => ({
      prompt: base,
      provider: "template",
      model: null,
      note: "nota de teste",
    }));
    mocks.getPromptBySlug.mockReset();
    mocks.insert.mockReset();
    mocks.ensureRuntimeTables.mockReset().mockResolvedValue(undefined);
    vi.mocked(buildPersonalizedPrompt).mockClear();
  });

  it("recusa JSON inválido", async () => {
    await expectError("{quebrado", "Envie um JSON válido.", { raw: true });
  });

  it.each([[["lista"]], ["texto"], [null], [42]])("recusa corpo que não é objeto (%j)", async (body) => {
    await expectError(body, "Envie os campos do formulário em um objeto JSON.");
  });

  it("recusa nome do alvo curto demais", async () => {
    await expectError({ targetName: " a " }, "Diga o nome do app, site ou programa que você quer investigar.");
  });

  it("recusa nome do alvo com mais de 160 caracteres", async () => {
    await expectError({ targetName: "a".repeat(161) }, "O texto é longo demais. Resuma os dados do projeto.");
  });

  it.each([
    ["focus", 1200],
    ["stack", 300],
    ["templateSlug", 200],
  ])("recusa %s acima de %i caracteres", async (field, max) => {
    await expectError(
      { targetName: "Meu App", [field]: "a".repeat((max as number) + 1) },
      "O texto é longo demais. Resuma os dados do projeto.",
    );
  });

  it.each([
    ["focus", 1200],
    ["stack", 300],
  ])("aceita %s com exatamente %i caracteres", async (field, max) => {
    const response = await POST(
      generateRequest(JSON.stringify({ targetName: "Meu App", [field]: "a".repeat(max as number) })),
    );
    expect(response.status).toBe(200);
  });

  it.each([
    ["targetType", "Tipo de alvo inválido."],
    ["goal", "Objetivo inválido."],
    ["level", "Nível inválido."],
    ["provider", "Provedor inválido."],
  ])("recusa %s fora da lista", async (field, message) => {
    await expectError({ targetName: "Meu App", [field]: "valor-inexistente" }, message);
  });

  it("aceita corpo mínimo e aplica os valores padrão", async () => {
    const response = await POST(generateRequest(JSON.stringify({ targetName: "  Meu App  " })));

    expect(response.status).toBe(200);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    const body = await response.json();
    expect(body).toMatchObject({ id: null, provider: "template", targetName: "Meu App" });

    expect(mocks.generatePromptWithAi).toHaveBeenCalledTimes(1);
    const [call] = mocks.generatePromptWithAi.mock.calls[0] as [{ preferred: string; base: string }];
    expect(call.preferred).toBe("auto");
    expect(body.prompt).toBe(call.base);
    expect(call.base).toContain("Meu App");

    expect(buildPersonalizedPrompt).toHaveBeenCalledWith({
      targetName: "Meu App",
      targetType: "site",
      goal: "entender-funcionalidade",
      focus: "",
      stack: "",
      level: "leigo",
      authorization: false,
      templateSlug: undefined,
    });

    // Sem DATABASE_URL a rota não tenta gravar e não consulta modelo base.
    expect(mocks.insert).not.toHaveBeenCalled();
    expect(mocks.getPromptBySlug).not.toHaveBeenCalled();
  });

  it("registra o erro e segue sem modelo base quando a leitura falha", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    mocks.getPromptBySlug.mockRejectedValue(new Error("banco fora do ar"));

    const response = await POST(
      generateRequest(JSON.stringify({ targetName: "Meu App", templateSlug: "modelo-x" })),
    );

    expect(response.status).toBe(200);
    expect(mocks.generatePromptWithAi).toHaveBeenCalledTimes(1);
    expect(error).toHaveBeenCalledWith("[api/generate] falha ao carregar modelo base", expect.any(Error));
  });

  it.each([["true"], [1], ["sim"]])("só aceita authorization === true (%j vira false)", async (value) => {
    const response = await POST(generateRequest(JSON.stringify({ targetName: "Meu App", authorization: value })));

    expect(response.status).toBe(200);
    expect(buildPersonalizedPrompt).toHaveBeenCalledWith(expect.objectContaining({ authorization: false }));
  });

  it("authorization: true chega ao gerador como true", async () => {
    const response = await POST(generateRequest(JSON.stringify({ targetName: "Meu App", authorization: true })));

    expect(response.status).toBe(200);
    expect(buildPersonalizedPrompt).toHaveBeenCalledWith(expect.objectContaining({ authorization: true }));
  });

  it("com DATABASE_URL grava o prompt e devolve o id", async () => {
    process.env.DATABASE_URL = "postgres://teste";
    const values = insertChain(async () => [{ id: 42 }]);

    const response = await POST(generateRequest(JSON.stringify({ targetName: "Meu App" })));

    expect(response.status).toBe(200);
    expect((await response.json()).id).toBe(42);
    expect(mocks.ensureRuntimeTables).toHaveBeenCalledTimes(1);
    expect(values).toHaveBeenCalledWith(
      expect.objectContaining({ targetName: "Meu App", targetType: "site", level: "leigo", provider: "template" }),
    );
  });

  it("registra a falha ao salvar sem os parâmetros da consulta e devolve id null", async () => {
    process.env.DATABASE_URL = "postgres://teste";
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const cause = Object.assign(new Error("relation \"generated_prompts\" does not exist"), { code: "42P01" });
    insertChain(async () => {
      throw new DrizzleQueryError(
        'insert into "generated_prompts" ("target_name") values ($1)',
        ["Projeto Secreto da Ana"],
        cause,
      );
    });

    const response = await POST(generateRequest(JSON.stringify({ targetName: "Projeto Secreto da Ana" })));

    expect(response.status).toBe(200);
    expect((await response.json()).id).toBeNull();
    expect(error).toHaveBeenCalledTimes(1);
    expect(error.mock.calls[0][0]).toBe("[api/generate] falha ao salvar prompt gerado");
    expect(error.mock.calls[0][1]).toMatchObject({ name: "DrizzleQueryError", cause: { code: "42P01" } });
    expect(inspect(error.mock.calls[0], { depth: null })).not.toContain("Projeto Secreto da Ana");
  });

  it("bloqueia a 7ª geração do mesmo IP com 429 e Retry-After", async () => {
    const ip = "198.51.100.70";
    for (let i = 0; i < 6; i += 1) {
      const response = await POST(generateRequest(JSON.stringify({ targetName: "Meu App" }), ip));
      expect(response.status).toBe(200);
    }

    const blocked = await POST(generateRequest(JSON.stringify({ targetName: "Meu App" }), ip));

    expect(blocked.status).toBe(429);
    expect(await blocked.json()).toEqual({
      error:
        "Muitas gerações em pouco tempo. Espere um minuto e tente de novo — as APIs gratuitas também têm limite.",
    });
    expect(Number(blocked.headers.get("Retry-After"))).toBeGreaterThanOrEqual(1);
    expect(mocks.generatePromptWithAi).toHaveBeenCalledTimes(6);
  });
});
