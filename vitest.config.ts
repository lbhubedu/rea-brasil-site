import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Testes unitários (Vitest). A pasta tests/ é do Playwright (E2E) e fica de fora.
export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
    exclude: ["node_modules/**", "tests/**", ".next/**"],
    restoreMocks: true,
    unstubGlobals: true,
  },
});
