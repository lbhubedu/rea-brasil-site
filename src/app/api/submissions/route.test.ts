import { inspect } from "node:util";
import { DrizzleQueryError } from "drizzle-orm/errors";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  getCategoriesWithCounts: vi.fn(),
  insert: vi.fn(),
  ensureRuntimeTables: vi.fn(),
}));

vi.mock("@/db", () => ({ db: { insert: mocks.insert } }));
vi.mock("@/db/seed", () => ({ ensureRuntimeTables: mocks.ensureRuntimeTables }));
vi.mock("@/lib/data", () => ({ getCategoriesWithCounts: mocks.getCategoriesWithCounts }));

import { GET, POST } from "@/app/api/submissions/route";

const globalForLimiter = globalThis as typeof globalThis & { __reaBrasilRateBuckets?: Map<string, unknown> };

const validSubmission = {
  name: "Minha construção",
  url: "https://exemplo.com.br",
  categorySlug: "web",
  summary: "Uma ferramenta que explica como o site funciona.",
  authorName: "Ana Contato",
  contact: "ana@example.com",
};

describe("/api/submissions: registro de erros", () => {
  beforeEach(() => {
    globalForLimiter.__reaBrasilRateBuckets?.clear();
    mocks.getCategoriesWithCounts.mockReset();
    mocks.insert.mockReset();
    mocks.ensureRuntimeTables.mockReset().mockResolvedValue(undefined);
  });

  it("GET registra o erro e devolve 500 quando o catálogo falha", async () => {
    const failure = new Error("banco fora do ar");
    mocks.getCategoriesWithCounts.mockRejectedValue(failure);
    const error = vi.spyOn(console, "error").mockImplementation(() => {});

    const response = await GET();

    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: "Catálogo indisponível." });
    expect(error).toHaveBeenCalledWith("[api/submissions] falha ao ler o catálogo de categorias", failure);
  });

  it("POST registra o erro sem nome e contato do autor e devolve 500 quando a gravação falha", async () => {
    const failure = new DrizzleQueryError(
      'insert into "submissions" ("name", "author_name", "contact") values ($1, $2, $3)',
      [validSubmission.name, validSubmission.authorName, validSubmission.contact],
      Object.assign(new Error("timeout exceeded when trying to connect"), { code: "57P01" }),
    );
    mocks.getCategoriesWithCounts.mockResolvedValue([{ slug: "web", name: "Web", total: 1 }]);
    mocks.insert.mockImplementation(() => {
      throw failure;
    });
    const error = vi.spyOn(console, "error").mockImplementation(() => {});

    const response = await POST(
      new Request("http://localhost/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-forwarded-for": "192.0.2.50" },
        body: JSON.stringify(validSubmission),
      }),
    );

    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({
      error: "Não conseguimos salvar agora. Tente novamente em instantes.",
    });
    expect(error).toHaveBeenCalledWith(
      "[api/submissions] falha ao salvar construção enviada",
      expect.objectContaining({ name: "DrizzleQueryError", cause: expect.objectContaining({ code: "57P01" }) }),
    );
    const logged = inspect(error.mock.calls[0], { depth: null });
    expect(logged).not.toContain(validSubmission.authorName);
    expect(logged).not.toContain(validSubmission.contact);
  });
});
