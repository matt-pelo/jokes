/**
 * Route-level verification for `GET /api/dad-joke`.
 *
 * Confirms the endpoint returns HTTP 200 and a non-empty joke string so the
 * route doesn't silently regress (e.g. helper rename, accidental empty list,
 * malformed JSON serialization). Deliberately minimal — does not assert
 * specific joke text, since the route picks at random.
 *
 * Run with: `npx vitest run app/api/dad-joke/route.test.ts`
 */

import { describe, expect, it } from "vitest";

import { GET } from "./route";

describe("GET /api/dad-joke", () => {
  it("responds 200 with a non-empty joke string", async () => {
    const response = await GET();

    expect(response.status).toBe(200);

    const body = (await response.json()) as { joke?: unknown };

    expect(typeof body.joke).toBe("string");
    expect((body.joke as string).trim().length).toBeGreaterThan(0);
  });

  it("is stable across repeated calls (always 200, always a non-empty joke)", async () => {
    // Random selection means we should hit different jokes; the contract we
    // care about is that every call still satisfies the basic shape.
    for (let i = 0; i < 10; i++) {
      const response = await GET();
      expect(response.status).toBe(200);

      const body = (await response.json()) as { joke?: unknown };
      expect(typeof body.joke).toBe("string");
      expect((body.joke as string).trim().length).toBeGreaterThan(0);
    }
  });
});
