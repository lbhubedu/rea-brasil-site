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

import { POST } from "@/app/api/generate/route";

const globalForLimiter = globalThis as typeof globalThis & { __reaBrasilRateBuckets?: Map<string, unknown> };

let ipCounter = 0;

function generateRequest(body: string) {
  return new Request("http://localhost/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-forwarded-for": `192.0.2.${++ipCounter}` },
    body,
  });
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
    mocks.ensureRuntimeTables.mockReset();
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
});
