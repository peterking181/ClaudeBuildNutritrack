# NutriTrack — Calorie & Macro Tracker

A single-page web app for logging daily meals and tracking calorie + macro intake. No accounts, no login — open it and start tracking.

## What It Does

- Browse and search 27 common foods; click **+ Add** to log to today's diary
- Set a daily calorie goal (2000 kcal default); live progress bar turns green → amber → red
- Macro breakdown bars (protein, carbs, fat) with per-nutrient goals and color coding
- Meal categories: **Breakfast · Lunch · Dinner · Snack** — auto-selected by time of day; entries grouped in the log
- Card-style log with per-category calorie subtotals and hover-to-reveal remove button
- AI-powered nutrition lookup via Gemini: describe a meal in text or upload a photo
- Three-tab Add Food UI: Quick Add (preset grid) · Describe Meal (AI text) · Upload Photo (AI image)
- Photo drop zone with drag-and-drop, image preview, and multi-item selection
- Skeleton loading state; polished empty state; SVG-icon inputs; smooth 200ms transitions
- Data persists across page refreshes via SQLite

## How to Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Framework | Next.js 16 (App Router)           |
| Language  | TypeScript                        |
| Styling   | Tailwind CSS v4                   |
| Database  | SQLite via `better-sqlite3`       |
| AI        | Gemini via `@google/generative-ai`|
| Runtime   | Node.js                           |

## Folder Structure

```
src/
  app/
    page.tsx              Main page — state, data fetching, layout
    layout.tsx            Root layout, metadata, Geist font
    globals.css           Tailwind + base styles + scrollbar
    api/
      log/route.ts        GET today's log, POST new entry (with meal_category)
      log/[id]/route.ts   DELETE entry by id
      ai/text/route.ts    POST text query → Gemini → nutrition JSON
      ai/image/route.ts   POST image → Gemini → nutrition JSON
  components/
    MacroSummary.tsx      Calorie progress bar + macro bars (protein/carbs/fat)
    AddFoodTabs.tsx       Meal category selector + tab switcher (Quick/Describe/Photo)
    FoodSearch.tsx        SVG search input + food grid (Quick Add)
    FoodCard.tsx          Food card with 4-stat footer (kcal | P | C | F)
    AiTextSearch.tsx      Text input → Gemini → result cards
    AiImageUpload.tsx     Drag-drop zone → preview → Gemini → confirm cards
    AiResultCard.tsx      AI result card with added/not-added state + checkmark
    DailyLog.tsx          Entries grouped by meal category with subtotals
    LogEntryRow.tsx       Row with hover-reveal remove button
  lib/
    db.ts                 SQLite singleton, schema init, meal_category migration
    foods.ts              27 predefined food items
    gemini.ts             Gemini client + analyzeTextQuery + analyzeImage
  types/
    index.ts              Food, NutritionResult, LogEntry, MealCategory
docs/                     Decision logs and improvement summaries
food-log.db               SQLite database (auto-created, gitignored)
```

## Design System

- **Background**: `bg-slate-50` — off-white, easy on eyes
- **Cards**: white, `border-slate-100`, `shadow-sm`, `rounded-2xl`
- **Primary action**: emerald-500 / emerald-600 hover
- **Meal category colors**: amber (Breakfast) · sky (Lunch) · violet (Dinner) · emerald (Snack)
- **Macro colors**: sky (protein) · violet (carbs) · amber (fat)
- **Progress**: green < 70% · amber 70–90% · red > 90%
- **Typography**: Geist Sans; `tabular-nums` on all numeric values
- **Motion**: `transition-all duration-200`; cards lift `-translate-y-0.5` on hover; buttons `active:scale-95`

## Next Steps

- **Deploy to Vercel**: `vercel --prod` — zero config with Next.js
- **Food history charts**: weekly calorie/macro trends using Recharts or Chart.js
- **User preferences**: editable daily calorie goal + per-macro targets stored in localStorage
- **Barcode scanning**: integrate Open Food Facts API with device camera for packaged foods
- **Custom serving sizes**: multiplier input (×1.5 for 150g) on any food card
- **Export to CSV**: download full log history for use in spreadsheets
