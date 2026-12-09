import { inspect } from "node:util";
import { DrizzleQueryError } from "drizzle-orm/errors";
import { describe, expect, it } from "vitest";

import { describeDbError } from "@/lib/safe-error";

describe("describeDbError", () => {
  it("remove os parâmetros de um DrizzleQueryError e mantém SQL e causa", () => {
    const cause = Object.assign(new Error('duplicate key value violates unique constraint "subscribers_email_key"'), {
      code: "23505",
      detail: "Key (email)=(pessoa@example.com) already exists.",
    });
    const error = new DrizzleQueryError('insert into "subscribers" ("email") values ($1)', ["pessoa@example.com"], cause);

    const summary = describeDbError(error);

    expect(summary).toEqual({
      name: "DrizzleQueryError",
      query: 'insert into "subscribers" ("email") values ($1)',
      cause: {
        name: "Error",
        message: 'duplicate key value violates unique constraint "subscribers_email_key"',
        code: "23505",
        cause: undefined,
      },
    });
    expect(inspect(summary, { depth: null })).not.toContain("pessoa@example.com");
  });

  it("resume um Error comum com nome, mensagem e código", () => {
    const error = Object.assign(new TypeError("falhou"), { code: "ECONNRESET" });

    expect(describeDbError(error)).toEqual({ name: "TypeError", message: "falhou", code: "ECONNRESET", cause: undefined });
  });

  it("limpa um DrizzleQueryError aninhado como causa", () => {
    const inner = new DrizzleQueryError("select $1", ["segredo@example.com"]);
    const outer = new Error("falha ao preparar tabelas", { cause: inner });

    const summary = describeDbError(outer);

    expect(summary.cause).toEqual({ name: "DrizzleQueryError", query: "select $1", cause: undefined });
    expect(inspect(summary, { depth: null })).not.toContain("segredo@example.com");
  });

  it("não serializa valores que não são Error", () => {
    expect(describeDbError({ email: "pessoa@example.com" })).toEqual({ name: "object" });
    expect(describeDbError("pessoa@example.com")).toEqual({ name: "string" });
  });
});
