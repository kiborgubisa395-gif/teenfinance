# TeenFinance architecture

All money is virtual. The app runs locally without accounts, payment services or external databases.
Data lives in this browser's localStorage under `teenfinance-platform-v2`. Clearing browser data removes it.
The previous `teenfinance-money` record is read for migration and is left intact.

## Structure

- `src/app` contains the dashboard and section routes.
- `src/components/workspace.tsx` supplies shared navigation and the workspace context.
- `src/components/finance.tsx`, `learning.tsx` and `overview.tsx` contain section views.
- `src/lib/model.ts` owns the ledger, goal balances, persistence and migration.
- `src/lib/i18n.ts` and `academy.ts` contain localized interface and lesson content.
- `tests/model.test.mjs` checks core calculations and migration.

Wallet balance is derived from the ledger. Saving moves virtual funds from the wallet to a goal;
returning funds reverses that movement. Editing an income or expense cannot make the current wallet
or a goal negative. Deleting a goal returns its saved funds and retains the transfer history.
XP is derived from completed lessons, quizzes and daily challenges. Each activity awards XP once.

## Extension points

Future features can use the same typed state and add their own route/view and translation keys.
Leaderboard and parent views would need a separate consent and account design before sharing data.
Achievements can extend the derived badge list in the profile. A simulator can use isolated copies
of ledger state. An assistant would require a separate design and review. None of these services
is connected in this local version.

## Checks

Run `npm run lint`, `npx tsc --noEmit`, and `npm run build`.
On Node 22.6 or newer, run `node --experimental-strip-types --test tests/model.test.mjs`.
