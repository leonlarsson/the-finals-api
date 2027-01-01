# THE FINALS API

A public API with every leaderboard of THE FINALS (Embark Studios). Live at https://api.the-finals-leaderboard.com, and used by https://the-finals-leaderboard.com (repo `leonlarsson/the-finals-leaderboard`) and other projects. It's a Cloudflare Worker built with Hono and zod-openapi.

Response shapes are public. Adding fields is fine, but don't rename or remove any without asking.

## Commands

Use `pnpm`, never npm, yarn or bun.

- `pnpm dev`: local Worker with empty local KV, D1 and R2. Live leaderboards work because they fetch from Embark, old ones need KV data
- `pnpm dev:remote`: uses the production KV and R2, so a write there is a production write
- `pnpm typecheck`
- `pnpm exec biome lint src`
- `pnpm biome`: lint, format and import order, writes fixes
- `pnpm run deploy`: deploys to production. Pushing to `main` does not deploy

There are no automated tests or CI. Run the typecheck and lint, then call the changed endpoint locally before saying anything is done.

## Structure

- `src/index.ts`: app setup, OpenAPI doc, cron handler and the authenticated backup endpoints
- `src/apis/leaderboard.ts`: every leaderboard. Each entry becomes a route in `src/routes/leaderboard.ts`
- `src/apis/embarkApi.ts`: Embark URLs and schemas for the live leaderboards, plus fetching and KV caching
- `src/schemas/leaderboards/`: one file per leaderboard, with a schema that validates and transforms Embark's data and a `UserSchema` for the OpenAPI spec
- `src/utils/indexToD1.ts`: indexes leaderboards into D1 for the player and club routes
- `src/db/schema.ts` and `migrations/`: Drizzle schema and the D1 migrations

## Leaderboards

- **Live** (`createLiveLeaderboard`): data is read from the `__NEXT_DATA__` script on Embark's leaderboard page, cached in KV for 10 to 20 minutes, and falls back to the KV backup if Embark fails
- **Old** (`createOldLeaderboard`): data is read from a fixed KV entry and never changes
- To add a leaderboard, or turn a live one into an old one, follow `src/apis/adding_new_api.md`
- Every page on Embark's site lists the current leaderboards in `pageProps.leaderboards`. Check there for the right slug instead of guessing it
- A new leaderboard must also be added to the site's `src/utils/leaderboards.tsx`. Deploy the API first

## KV keys

- `cache_<path>`: short-lived cache of Embark data
- `backup_<id>_<platform>`: backup of a live leaderboard
- `data_<id>_<platform>`: data of an old leaderboard
- The platform is left out for leaderboards without platforms, and community events use `event_<id>`

## Crons

Times are in UTC.

- Every 2 hours: back up live leaderboards to KV
- Every 4 hours: index live leaderboards to D1
- Every 12 hours: back up live leaderboards to R2

## D1

- Never write to the production database to test something. Reads are fine
- Test write queries against a throwaway `node:sqlite` database first. Typecheck passing says nothing about whether the SQL works
- D1 bills per row written, including index writes. Skip rows that haven't changed, and treat `rank` and `change` as noise because they shift when other players move
- D1 allows about 100 bound parameters per statement and has a CPU limit per query, so avoid joins between large tables
- The player and club routes are marked `[UNSTABLE]` on purpose. Ask before removing that

## Code style

- Named exports for new files, even though some older utils use default exports
- Comments only when something isn't obvious from the code. One line, plain words, no em dashes

## Git

- **No Claude attribution, ever**: no Co-Authored-By, no "Generated with" line, and no mention of Claude in commits, PR titles or bodies, or branch names
- Commit messages are short and lowercase, like `add S11 Orbital Hitters`
- `core.autocrlf=true` checks files out as CRLF on Windows, while Biome expects LF. Format errors that are only about line endings can be ignored, and shouldn't be committed as changes
