# NutriTrack — Build & Improvement Plan

## What We Built

A polished, professional-grade calorie and macro tracker for the web. Core capabilities:

- **Meal logging** — 27 preset foods in a searchable grid, with meal-category assignment (Breakfast / Lunch / Dinner / Snack) auto-detected from time of day
- **AI nutrition lookup** — describe a meal in text or upload a photo; Gemini returns per-item calorie and macro estimates as selectable cards
- **Daily goal tracking** — 2000 kcal default; a live progress bar changes color as you approach and exceed your goal (green → amber → red)
- **Macro breakdown** — protein, carbs, and fat each get their own progress bar against a daily goal (150g / 200g / 65g)
- **Categorized log** — entries grouped by meal with per-category calorie subtotals; hover to reveal remove button
- **Persistence** — SQLite via `better-sqlite3`; entries survive page refresh; meal_category migrated non-destructively on existing databases
- **Skeleton loading** — geometry-matching shimmer skeleton on first load
- **Polished empty state** — guided prompt when no meals logged yet

## What We Improved

Starting from a working-but-tutorial-looking foundation, three rounds of improvement produced:

| Area | Before | After |
|------|--------|-------|
| Summary card | Flat emerald hero block, text-only stats | White card, calorie progress bar, 3 macro bars |
| Log organization | Flat list, no grouping | Grouped by meal category with colored headers and kcal subtotals |
| Meal categories | Not present | 4 categories, auto-detected by hour, persisted to DB |
| Color system | Mixed `gray-*` / `slate-*` | Unified `slate-*` + semantic category colors |
| Icons in inputs | Emoji (misaligned, inaccessible) | Inline SVG icons |
| Card interactivity | Static | Hover lift (`-translate-y-0.5 shadow-md`) + `active:scale-95` |
| Numbers | Variable-width rendering | `tabular-nums` throughout |
| Loading state | Single pulsing bar | Skeleton matching real layout |
| Empty state | One gray sentence | Centered two-line guidance with icon |
| Error state | ⚠️ emoji + text | SVG alert icon + semantic red card |
| Drag-and-drop | Basic | `dragging` state tracked; border + bg + cursor + icon all respond |
| App metadata | "Calorie Tracker" | "NutriTrack — Daily Calorie & Macro Tracker" |

## Future Roadmap

### Ship
- **Deploy to Vercel** — `vercel --prod`; zero configuration required for Next.js; add `GEMINI_API_KEY` to project env vars

### Near-term Features
- **Food history charts** — weekly calorie/macro trends (Recharts or Chart.js); roll up day-by-day totals from the existing SQLite data
- **User preferences** — editable daily goal and per-macro targets; persist in localStorage; no backend change needed
- **Custom serving sizes** — a multiplier input on each food card (e.g. ×1.5 for 150g); multiply all nutrition values before posting

### Bigger Additions
- **Barcode scanning** — integrate Open Food Facts API with `html5-qrcode` for packaged food lookup via device camera
- **Multi-day log** — date picker in the header; API already stores `date` per entry, just needs a `?date=` query param
- **Export to CSV** — download full log history; single API route that queries all entries and returns `text/csv`
- **PWA support** — `next-pwa` plugin; makes the app installable on mobile with offline access to cached data
