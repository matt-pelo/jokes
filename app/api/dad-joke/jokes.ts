/**
 * Hard-coded dad jokes plus the response shape for the daily dad joke API.
 *
 * The route handler at `app/api/dad-joke/route.ts` is intentionally thin —
 * it just imports `pickRandomDadJoke()` and serializes the result. Keeping
 * the data and shape in this module makes it trivial to add new jokes or
 * extend the payload without touching the HTTP layer.
 */

/**
 * JSON payload returned by `GET /api/dad-joke`.
 *
 * - `joke`: the joke text itself (the primary thing callers want).
 * - `index`: 0-based index into the hard-coded list — useful for debugging
 *   ("which joke did I get?") and for clients that want to dedupe.
 * - `total`: size of the underlying list, so clients can reason about
 *   uniqueness/coverage without an extra round-trip.
 * - `timestamp`: ISO-8601 UTC timestamp the response was generated at.
 */
export type DadJokeResponse = {
  joke: string;
  index: number;
  total: number;
  timestamp: string;
};

/**
 * Hard-coded list of dad jokes. Order is meaningful only insofar as it
 * defines the stable `index` values returned in the response — appending
 * new jokes at the end is always safe; reordering is a breaking change
 * for any client relying on `index`.
 */
export const DAD_JOKES: readonly string[] = [
  "I'm reading a book about anti-gravity. It's impossible to put down.",
  "Why don't skeletons fight each other? They don't have the guts.",
  "I told my wife she was drawing her eyebrows too high. She looked surprised.",
  "What do you call cheese that isn't yours? Nacho cheese.",
  "Why did the scarecrow win an award? Because he was outstanding in his field.",
  "I used to play piano by ear, but now I use my hands.",
  "Did you hear about the mathematician who's afraid of negative numbers? He'll stop at nothing to avoid them.",
  "I'm on a seafood diet. I see food and I eat it.",
  "Why don't scientists trust atoms? Because they make up everything.",
  "What did the ocean say to the shore? Nothing, it just waved.",
] as const;

/**
 * Pick a uniformly random joke and wrap it in the standard response shape.
 *
 * The optional `now` parameter exists purely so tests (and the route
 * handler, if it ever wants deterministic timestamps) can inject a clock.
 */
export function pickRandomDadJoke(now: Date = new Date()): DadJokeResponse {
  const index = Math.floor(Math.random() * DAD_JOKES.length);
  return {
    joke: DAD_JOKES[index],
    index,
    total: DAD_JOKES.length,
    timestamp: now.toISOString(),
  };
}
