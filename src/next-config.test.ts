import { describe, expect, it } from "vitest";
import nextConfig from "../next.config";

describe("cabeçalhos de segurança (next.config.ts)", () => {
  async function loadRules() {
    expect(nextConfig.headers).toBeTypeOf("function");
    return (await nextConfig.headers!()) ?? [];
  }

  async function headerMap() {
    const rules = await loadRules();
    return new Map(rules[0].headers.map((header) => [header.key, header.value]));
  }

  it("aplica uma única regra para todas as rotas", async () => {
    const rules = await loadRules();
    expect(rules).toHaveLength(1);
    expect(rules[0].source).toBe("/:path*");
  });

  it("envia os cabeçalhos de segurança esperados", async () => {
    const headers = await headerMap();
    expect(headers.get("X-Frame-Options")).toBe("DENY");
    expect(headers.get("X-Content-Type-Options")).toBe("nosniff");
    expect(headers.get("Referrer-Policy")).toBe("strict-origin-when-cross-origin");
    expect(headers.get("Strict-Transport-Security")).toBe("max-age=63072000; includeSubDomains; preload");
  });

  it("define uma CSP que bloqueia iframes e objetos e libera o Google Fonts", async () => {
    const csp = (await headerMap()).get("Content-Security-Policy") ?? "";
    const directives = new Map(
      csp.split(";").map((directive) => {
        const [name, ...sources] = directive.trim().split(/\s+/);
        return [name, sources] as const;
      }),
    );

    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("object-src 'none'");
    expect(directives.get("style-src")).toContain("https://fonts.googleapis.com");
    expect(directives.get("font-src")).toContain("https://fonts.gstatic.com");
  });
});
