import { expect, test } from "@playwright/test";
const base = process.env.TEST_BASE_URL ?? "http://127.0.0.1:3000";
test("coleção REAP: escopo, integridade e formatos de saída", async ({
  request,
}) => {
  const res = await request.get(base + "/api/prompts");
  expect(res.ok()).toBeTruthy();
  const { items } = await res.json();
  const reap = items.filter(
    (p: { collection: string }) => p.collection === "REAP",
  );
  expect(reap.length).toBe(104);
  expect(new Set(reap.map((p: { slug: string }) => p.slug)).size).toBe(104);
  expect(new Set(reap.map((p: { chapter: number }) => p.chapter)).size).toBe(
    24,
  );
  for (const format of ["skills", "markdown"]) {
    const r = await request.get(
      base + "/api/prompts/exportar?formato=" + format,
    );
    expect(r.ok()).toBeTruthy();
    expect(r.headers()["content-disposition"]).toContain("attachment");
    expect((await r.body()).length).toBeGreaterThan(10000);
  }
  expect(
    (await request.get(base + "/api/prompts/exportar?formato=outro")).status(),
  ).toBe(400);
});
test("busca, capítulo, personalização e salvos", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(base);
  await expect(
    page.getByRole("heading", { name: "Biblioteca de prompts REAP." }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Explorar biblioteca" }).click();
  await page.getByRole("button", { name: "Sistemas", exact: true }).click();
  await expect(page.locator(".chapter-tile").first()).toContainText(
    "Binários nativos",
  );
  await page.getByRole("button", { name: "Todos", exact: true }).click();
  await page.getByRole("searchbox").fill("pclntab");
  await expect(page.locator(".prompt-tile").first()).toContainText("Go");
  await page.getByRole("button", { name: "Limpar busca" }).click();
  await page
    .locator(".chapter-tile")
    .filter({ hasText: "Rastreamento de funções" })
    .click();
  await page
    .getByRole("link", { name: "Explicar uma funcionalidade", exact: true })
    .click();
  await page.locator(".work-field input").first().fill("exportar notas");
  await expect(page.locator("#assembled-prompt")).toContainText(
    "exportar notas",
  );
  await page.getByRole("button", { name: "Salvar", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Salvo", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.goto(base + "/prompts?visao=salvos#acervo");
  await expect(page.locator(".prompt-tile")).toHaveCount(1);
  await expect(page.locator(".prompt-tile")).toContainText(
    "Explicar uma funcionalidade",
  );
  expect(errors).toEqual([]);
});
test("responsividade e navegação móvel", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base);
  await expect(page.getByRole("button", { name: "Abrir menu" })).toBeVisible();
  await page.getByRole("button", { name: "Abrir menu" }).click();
  await page
    .getByRole("navigation", { name: "Navegação móvel" })
    .getByRole("link", { name: "Guia da coleção REAP" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Da pergunta à evidência." }),
  ).toBeVisible();
  await page.getByRole("link", { name: /Pacotes para agentes/ }).click();
  await expect(
    page.getByRole("heading", { name: "A biblioteca no seu agente" }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBeTruthy();
});

test("filtros por nível, busca vazia e cópia do texto montado", async ({
  browser,
}) => {
  const context = await browser.newContext({
    permissions: ["clipboard-read", "clipboard-write"],
  });
  const page = await context.newPage();
  await page.goto(base + "/prompts#acervo");
  await page
    .getByRole("button", { name: "Opções de filtro e visualização" })
    .click();
  await page
    .getByLabel("Nível de experiência", { exact: true })
    .selectOption("Iniciante");
  await page.getByRole("button", { name: "Ver resultados" }).click();
  await expect(page.locator(".active-filter")).toContainText("Iniciante");
  await page.getByRole("searchbox").fill("sem-nenhum-roteiro-6432");
  await expect(page.getByText("Nenhum resultado por aqui.")).toBeVisible();
  await page.getByRole("button", { name: "Voltar aos capítulos" }).click();
  await page.getByRole("button", { name: "Mostrar mais" }).click();
  await expect(page.locator(".chapter-tile")).toHaveCount(12);
  await page.goto(base + "/prompts/explicar-uma-funcao");
  await page.locator(".work-field input").first().fill("exportar minhas notas");
  await page
    .getByRole("button", { name: "Copiar prompt", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Copiado!", exact: true }),
  ).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "exportar minhas notas",
  );
  await context.close();
});
