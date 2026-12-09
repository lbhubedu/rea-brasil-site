import { beforeEach, describe, expect, it, vi } from "vitest";
import { generatePromptWithAi } from "@/lib/ai";

const options = {
  base: "# Prompt local\n\nConteúdo do motor local.",
  system: "sistema",
  user: "usuário",
};

describe("generatePromptWithAi", () => {
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  it("modo template não chama a rede nem registra aviso", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const result = await generatePromptWithAi({ ...options, preferred: "template" });

    expect(result.provider).toBe("template");
    expect(result.prompt).toBe(options.base);
    expect(fetchMock).not.toHaveBeenCalled();
    expect(warn).not.toHaveBeenCalled();
  });

  it("registra aviso e usa o motor local quando a rede falha em todos os provedores", async () => {
    const fetchMock = vi.fn().mockRejectedValue(new TypeError("fetch failed"));
    vi.stubGlobal("fetch", fetchMock);

    const result = await generatePromptWithAi({ ...options, preferred: "auto" });

    expect(fetchMock).toHaveBeenCalled();
    expect(result).toMatchObject({ prompt: options.base, provider: "template", model: null });
    expect(result.note).toContain("Kilo Gateway: TypeError");
    expect(result.note).toContain("Pollinations: TypeError");
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0][0]).toBe("[lib/ai] provedores de IA indisponíveis, usando o motor local");
    expect(warn.mock.calls[0][1]).toContain("Kilo Gateway: TypeError");
  });

  it("registra aviso quando o provedor escolhido responde com erro HTTP", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("indisponível", { status: 503 }));
    vi.stubGlobal("fetch", fetchMock);

    const result = await generatePromptWithAi({ ...options, preferred: "kilogateway" });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(String(fetchMock.mock.calls[0][0])).toContain("/chat/completions");
    expect(result).toMatchObject({ prompt: options.base, provider: "template", model: null });
    expect(warn).toHaveBeenCalledWith(
      "[lib/ai] provedores de IA indisponíveis, usando o motor local",
      "Kilo Gateway: HTTP 503",
    );
  });
});
