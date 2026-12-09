import { z, type ZodType } from "zod";

// Helper compartilhado para validar o corpo das rotas de API com Zod.
// Faz o parse do JSON e roda o schema. Em caso de erro, devolve uma
// Response 400 já formatada com a mensagem em português adequada.
// As mensagens e os códigos de status são iguais aos da validação manual
// anterior, então o comportamento externo das rotas não muda.

export type ParseResult<T> = { ok: true; data: T } | { ok: false; response: Response };

export async function parseJsonBody<T>(
  request: Request,
  schema: ZodType<T>,
  invalidJsonMessage = "Envie um JSON válido.",
): Promise<ParseResult<T>> {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return { ok: false, response: Response.json({ error: invalidJsonMessage }, { status: 400 }) };
  }

  const result = schema.safeParse(payload);
  if (!result.success) {
    const message = result.error.issues[0]?.message ?? "Dados inválidos.";
    return { ok: false, response: Response.json({ error: message }, { status: 400 }) };
  }

  return { ok: true, data: result.data };
}

export { z };
