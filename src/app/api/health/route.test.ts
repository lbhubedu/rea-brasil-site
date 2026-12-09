import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ execute: vi.fn() }));

vi.mock("@/db", () => ({ db: { execute: mocks.execute } }));

import { GET } from "@/app/api/health/route";

describe("GET /api/health", () => {
  beforeEach(() => {
    mocks.execute.mockReset();
  });

  it("responde ok quando o banco responde", async () => {
    mocks.execute.mockResolvedValue({ rows: [] });
    const error = vi.spyOn(console, "error").mockImplementation(() => {});

    const response = await GET();

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
    expect(error).not.toHaveBeenCalled();
  });

  it("registra o erro com prefixo da rota e devolve 500 quando o banco falha", async () => {
    const failure = new Error("DATABASE_URL is required");
    mocks.execute.mockRejectedValue(failure);
    const error = vi.spyOn(console, "error").mockImplementation(() => {});

    const response = await GET();

    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ ok: false });
    expect(error).toHaveBeenCalledWith("[api/health] verificação do banco falhou", failure);
  });
});
