import { describe, expect, it } from "vitest";
import { parseJsonBody, z } from "@/lib/validation";

function jsonRequest(body: string) {
  return new Request("http://localhost/api/teste", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
  });
}

const schema = z.object({
  nome: z.string().min(2, "Nome curto demais.").transform((value) => value.toUpperCase()),
  idade: z.number({ message: "Idade inválida." }),
});

describe("parseJsonBody", () => {
  it("devolve 400 com a mensagem padrão quando o JSON é inválido", async () => {
    const result = await parseJsonBody(jsonRequest("{não é json"), schema);
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.response.status).toBe(400);
    expect(await result.response.json()).toEqual({ error: "Envie um JSON válido." });
  });

  it("usa a mensagem personalizada de JSON inválido", async () => {
    const result = await parseJsonBody(jsonRequest(""), schema, "JSON quebrado.");
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.response.status).toBe(400);
    expect(await result.response.json()).toEqual({ error: "JSON quebrado." });
  });

  it("devolve 400 com a mensagem do primeiro erro do schema", async () => {
    const result = await parseJsonBody(jsonRequest(JSON.stringify({ nome: "a", idade: "x" })), schema);
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.response.status).toBe(400);
    expect(await result.response.json()).toEqual({ error: "Nome curto demais." });
  });

  it("devolve os dados já transformados quando o corpo é válido", async () => {
    const result = await parseJsonBody(jsonRequest(JSON.stringify({ nome: "ana", idade: 30 })), schema);
    expect(result).toEqual({ ok: true, data: { nome: "ANA", idade: 30 } });
  });
});
