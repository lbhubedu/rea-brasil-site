import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { rateLimit } from "@/lib/rate-limit";

const globalForLimiter = globalThis as typeof globalThis & { __reaBrasilRateBuckets?: Map<string, unknown> };

function requestFrom(headers: Record<string, string> = {}) {
  return new Request("http://localhost/api/teste", { headers });
}

describe("rateLimit", () => {
  beforeEach(() => {
    globalForLimiter.__reaBrasilRateBuckets?.clear();
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2025-01-01T00:00:00Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("permite até o limite e depois bloqueia com retryAfterSeconds arredondado para cima", () => {
    const request = requestFrom({ "x-forwarded-for": "10.0.0.1" });
    for (let i = 0; i < 3; i += 1) {
      expect(rateLimit(request, "escopo", 3, 10_000)).toEqual({ ok: true, retryAfterSeconds: 0 });
    }

    vi.advanceTimersByTime(1_500);
    // Restam 8,5 s na janela: o valor é arredondado para 9.
    expect(rateLimit(request, "escopo", 3, 10_000)).toEqual({ ok: false, retryAfterSeconds: 9 });
  });

  it("retryAfterSeconds nunca é menor que 1", () => {
    const request = requestFrom({ "x-forwarded-for": "10.0.0.2" });
    rateLimit(request, "escopo", 1, 1_000);
    vi.advanceTimersByTime(999);
    expect(rateLimit(request, "escopo", 1, 1_000)).toEqual({ ok: false, retryAfterSeconds: 1 });
  });

  it("libera de novo depois que a janela expira", () => {
    const request = requestFrom({ "x-forwarded-for": "10.0.0.3" });
    rateLimit(request, "escopo", 1, 5_000);
    expect(rateLimit(request, "escopo", 1, 5_000).ok).toBe(false);

    vi.advanceTimersByTime(5_000);
    expect(rateLimit(request, "escopo", 1, 5_000).ok).toBe(true);
    expect(rateLimit(request, "escopo", 1, 5_000).ok).toBe(false);
  });

  it("usa o primeiro IP do x-forwarded-for, sem espaços", () => {
    rateLimit(requestFrom({ "x-forwarded-for": " 1.1.1.1 , 2.2.2.2" }), "escopo", 1, 60_000);
    expect(globalForLimiter.__reaBrasilRateBuckets?.has("escopo:1.1.1.1")).toBe(true);
    // Mesmo cliente com outro proxy na cadeia continua bloqueado.
    expect(rateLimit(requestFrom({ "x-forwarded-for": "1.1.1.1, 3.3.3.3" }), "escopo", 1, 60_000).ok).toBe(false);
  });

  it("cai para x-real-ip quando não há x-forwarded-for", () => {
    rateLimit(requestFrom({ "x-real-ip": "4.4.4.4" }), "escopo", 1, 60_000);
    expect(globalForLimiter.__reaBrasilRateBuckets?.has("escopo:4.4.4.4")).toBe(true);
  });

  it("usa 'desconhecido' quando não há cabeçalho de IP", () => {
    rateLimit(requestFrom(), "escopo", 1, 60_000);
    expect(globalForLimiter.__reaBrasilRateBuckets?.has("escopo:desconhecido")).toBe(true);
    expect(rateLimit(requestFrom(), "escopo", 1, 60_000).ok).toBe(false);
  });

  it("escopos diferentes têm contadores independentes", () => {
    const request = requestFrom({ "x-forwarded-for": "5.5.5.5" });
    expect(rateLimit(request, "generate", 1, 60_000).ok).toBe(true);
    expect(rateLimit(request, "generate", 1, 60_000).ok).toBe(false);
    expect(rateLimit(request, "subscribe", 1, 60_000).ok).toBe(true);
  });

  it("IPs diferentes têm contadores independentes", () => {
    expect(rateLimit(requestFrom({ "x-forwarded-for": "6.6.6.6" }), "escopo", 1, 60_000).ok).toBe(true);
    expect(rateLimit(requestFrom({ "x-forwarded-for": "6.6.6.6" }), "escopo", 1, 60_000).ok).toBe(false);
    expect(rateLimit(requestFrom({ "x-forwarded-for": "7.7.7.7" }), "escopo", 1, 60_000).ok).toBe(true);
  });
});
