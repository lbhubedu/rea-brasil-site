import { DrizzleQueryError } from "drizzle-orm/errors";

export type SafeErrorSummary = {
  name: string;
  message?: string;
  code?: string;
  query?: string;
  cause?: SafeErrorSummary;
};

function errorCode(error: Error): string | undefined {
  const code = (error as { code?: unknown }).code;
  return typeof code === "string" ? code : undefined;
}

/**
 * Resume um erro de banco para os logs sem os valores enviados na consulta.
 *
 * O DrizzleQueryError monta a mensagem como "Failed query: ...\nparams: ...",
 * e os parâmetros trazem dados pessoais (e-mail, nome, contato). Aqui ficam só
 * o SQL com placeholders ($1, $2...), o nome, o código SQLSTATE e a mensagem
 * da causa. O campo "detail" do Postgres, que pode repetir valores, é omitido.
 */
export function describeDbError(error: unknown, depth = 0): SafeErrorSummary {
  if (!(error instanceof Error)) {
    return { name: typeof error };
  }

  if (error instanceof DrizzleQueryError) {
    return {
      name: "DrizzleQueryError",
      query: error.query,
      cause: error.cause && depth < 3 ? describeDbError(error.cause, depth + 1) : undefined,
    };
  }

  return {
    name: error.name,
    message: error.message,
    code: errorCode(error),
    cause: error.cause && depth < 3 ? describeDbError(error.cause, depth + 1) : undefined,
  };
}
