import { defineConfig } from "vitest/config";

/**
 * Minimal Vitest config.
 *
 * - `node` environment is sufficient because we only test API route handlers
 *   (no React rendering, no DOM). If/when component tests are added, switch
 *   to `jsdom` or `happy-dom`.
 * - Picks up any `*.test.ts(x)` file under the project (e.g. co-located route
 *   tests like `app/api/dad-joke/route.test.ts`).
 */
export default defineConfig({
  test: {
    environment: "node",
    include: ["**/*.test.{ts,tsx}"],
    exclude: ["node_modules/**", ".next/**", ".unbuilt/**"],
  },
});
