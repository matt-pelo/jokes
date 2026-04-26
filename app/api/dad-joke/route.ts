/**
 * GET /api/dad-joke — returns one random dad joke from a hard-coded list.
 *
 * The data and response shape live in `./jokes` so this handler stays
 * a thin HTTP wrapper: pick a joke, serialize it as JSON. No external
 * APIs, no runtime dependencies, no caching tricks.
 *
 * The handler is marked dynamic (`force-dynamic`) so each request gets a
 * freshly-rolled random joke instead of a build-time-prerendered one.
 */

import { NextResponse } from "next/server";

import { pickRandomDadJoke, type DadJokeResponse } from "./jokes";

// Opt out of static rendering — we want a new random joke per request.
export const dynamic = "force-dynamic";

export function GET(): NextResponse<DadJokeResponse> {
  return NextResponse.json(pickRandomDadJoke());
}
