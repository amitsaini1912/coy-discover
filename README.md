# Coy - Discover tab

Assignment for the Coy SDE Intern role (Part B).

A swipe based Discover tab, similar to Tinder/Bumble. Since I don't have access to Coy's codebase I made it a separate Next.js app with a bottom tab bar: Home (left blank as asked), Discover and Matches.

**Stack:** Next.js 14 (app router + API routes), framer-motion for the swipe animations, a JSON file as the db, vitest for tests.

## Running it

```bash
npm install
npm run dev
```

Open http://localhost:3000 (works best in mobile view in devtools, or on a phone).

```bash
npm test
```

The db file (`data/db.json`) gets created and seeded the first time the API is called. To start the demo over:

```bash
curl -X POST http://localhost:3000/api/reset
```

## What's done

- 30 mock profiles with name, age, photo, bio, city/college and interests. 10 of them have already liked the user, so you get matches while demoing.
- One card at a time. Drag left/right on phone, buttons (or arrow keys) on desktop. The card tilts while dragging and shows LIKE / PASS, and a small toast shows after every swipe.
- A profile you've swiped on never shows again. This is checked on the server too, not only in the UI, and swiping the same profile twice gives a 409.
- "It's a match!" popup when both people like each other, plus a Matches tab with all mutual matches.
- Empty states for no more profiles and no matches yet.
- Everything is saved in the JSON file so it stays after reloads.

## API

| Method | Route | Body | Returns |
|---|---|---|---|
| GET | `/feed` | - | `{ profiles }` not swiped yet |
| POST | `/swipe` | `{ profileId, action }` (`like` or `pass`) | `{ matched: false }` or `{ matched: true, match }` |
| GET | `/matches` | - | `{ matches }` |

They also work under `/api/...`. Errors: 400 for bad input, 404 for an unknown profile, 409 if already swiped.

## Keeping likes private

Coy's main promise is that you never find out who liked you unless it's mutual, so I tried not to leak it anywhere:

- The fact that someone liked you is only stored on the server as a swipe record. Profiles are passed through a function (`toPublic`) that only copies the allowed fields, so even if I add a field to profiles later it won't get sent by mistake.
- The swipe API gives the exact same response for a pass and for a like that isn't mutual. Otherwise you could like someone and tell from the response whether they'd liked you.
- The feed order has nothing to do with who liked you (if likers came first, the order itself would give it away).
- You can't pass on someone and then like them later to "test" them, since a swipe can't be changed.

There are tests for these in `tests/discover.test.js`.

## Code structure

```
lib/discover.js    feed, swipe and match logic (no file access, so easy to test)
lib/store.js       reading/writing the json db
lib/seed.js        mock profiles
app/api/           route handlers
components/        Discover (card stack), MatchModal, Matches
tests/             unit tests
```

## What I'd add with more time

- Use a real DB (SQLite/Postgres) with a unique index on (from, to) for swipes, instead of the JSON file + in-memory lock (that only works with a single server).
- Undo the last pass (with a short time limit).
- Feed ranking by shared interests or college instead of a fixed order.
- Paginate the feed instead of returning everything at once.
- e2e tests for the swipe flow (Playwright).
