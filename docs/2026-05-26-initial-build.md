# Initial Build — 2026-05-26

## What Was Built

A full single-page calorie tracker running at `localhost:3000`. Users can:
- Search or browse 27 preset foods
- Log foods to today's diary with one click
- See live calorie + macro (P/C/F) totals
- Remove entries
- Refresh the page and keep their data

## Technical Choices

### Next.js 16 with App Router
Chosen for full-stack capability in a single project — API routes live alongside UI components. The App Router enables clean separation between server-only code (SQLite, API routes) and client components (interactive UI).

### SQLite via `better-sqlite3`
Chosen over alternatives for the persistence requirement:
- **vs localStorage**: localStorage is browser-only and can't be queried server-side. SQLite persists reliably on disk.
- **vs Prisma + SQLite**: Prisma adds schema migration overhead unnecessary for a simple single-table local app.
- **vs PostgreSQL/MySQL**: Overkill for a local single-user app with no deployment requirement.
- `better-sqlite3` is synchronous and zero-config — perfect for API routes.

### Tailwind CSS v4
The scaffolded project uses Tailwind v4, which drops the `tailwind.config.js` file in favor of CSS-first configuration via `@import "tailwindcss"`. No breaking changes for utility class usage.

### Client Component for Main Page
`page.tsx` uses `'use client'` because it manages local state (log entries, loading) and makes fetch calls to the API routes. The API routes themselves remain server-only.

### `serverExternalPackages: ['better-sqlite3']`
Added to `next.config.ts` so Next.js does not attempt to bundle the native `better-sqlite3` addon — it's loaded at runtime by Node.js instead.

### Data Model
Single `food_log` table with a `date TEXT` column (YYYY-MM-DD). Filtering by today's date is done in the GET API route. This keeps the schema simple while allowing future history features.

### Predefined Foods
27 common foods with nutritional values per typical serving (not always 100g — e.g. "1 large egg", "1 tbsp olive oil"). Values sourced from standard nutritional references.

## What Was Not Built (Intentionally)

- **Serving size multiplier**: deferred to keep Add UX single-click
- **Custom food entry**: deferred; the 27-item preset covers common use cases
- **Auth/accounts**: explicitly out of scope per requirements
- **Daily calorie goal**: deferred; summary shows actuals only

## File Inventory

| File | Purpose |
|------|---------|
| `src/types/index.ts` | Shared TypeScript interfaces |
| `src/lib/db.ts` | SQLite init + singleton |
| `src/lib/foods.ts` | 27 preset foods array |
| `src/app/api/log/route.ts` | GET + POST log entries |
| `src/app/api/log/[id]/route.ts` | DELETE log entry |
| `src/components/MacroSummary.tsx` | Totals banner |
| `src/components/FoodCard.tsx` | Single food quick-add card |
| `src/components/FoodSearch.tsx` | Search input + food grid |
| `src/components/DailyLog.tsx` | Today's log list |
| `src/components/LogEntryRow.tsx` | Single log row |
| `src/app/page.tsx` | Main page, state management |
