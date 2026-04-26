# Jokes

A tiny Next.js 15 App Router app that ships a daily dad joke endpoint.

## Daily dad joke API

Returns one random dad joke from a hard-coded in-app list. No external API calls, no auth, no rate limit — just a joke.

- **Endpoint:** `GET /api/joke`
- **Response:** `200 OK`, `Content-Type: application/json`

### Sample response

```json
{
  "joke": "I'm reading a book about anti-gravity. It's impossible to put down."
}
```

### Curl example

Run the dev server first (`npm run dev`), then in another terminal:

```bash
curl -s http://localhost:3000/api/joke
```

Pipe through `jq` for pretty output:

```bash
curl -s http://localhost:3000/api/joke | jq
```

In production, swap `http://localhost:3000` for the deployed origin (e.g. `https://your-deployment.vercel.app/api/joke`).

Each call returns a fresh random pick from the list, so hitting it repeatedly will cycle through the available jokes.
