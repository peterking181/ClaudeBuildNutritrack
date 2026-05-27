# Design Review & Improvement Log — 2026-05-27

## What Ralph Found

**Starting point (pre-review state):**

- The app had a working feature set but a tutorial-project aesthetic:
  - Flat emerald hero card for the summary — no goal, no progress indicator
  - Simple list log with no grouping or hierarchy
  - Gray-toned components inconsistent across files
  - Emoji used as icons inside inputs (🔍 in search field)
  - Log rows had no meal categorization — everything dumped in a flat list
  - Empty state was a single line of gray text
  - Loading state was a single pulsing emerald bar (not a skeleton)
  - Numbers not set in `tabular-nums` — widths shifted on update
  - No `active:scale-95` on buttons — interactions felt flat
  - Missing `transition-all duration-200` on card hovers

**Specific gaps identified:**

| Gap | Impact |
|-----|--------|
| No daily calorie goal | User has no anchor — "am I on track?" impossible to answer |
| No macro progress bars | Macro breakdown was text-only, not scannable |
| No meal categories | Breakfast coffee and midnight snack indistinguishable in log |
| Gray color system inconsistency | `gray-*` and `slate-*` mixed randomly |
| Emoji icons in form inputs | Misaligned, unscalable, non-accessible |
| No hover lift on cards | Grid feels static, not interactive |
| Skeleton loading missing | Content flash on first load is jarring |

---

## What Was Improved

### Round 1 — Core Features + Architecture

**`src/types/index.ts`**
- Added `MealCategory = 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack'`
- Added `meal_category: MealCategory` to `LogEntry`

**`src/lib/db.ts`**
- Schema updated to include `meal_category TEXT NOT NULL DEFAULT 'Snack'`
- Non-destructive `ALTER TABLE ... ADD COLUMN` migration for existing databases

**`src/app/api/log/route.ts`**
- POST now accepts and persists `meal_category`
- Type updated to `NutritionResult` (was importing `Food` incorrectly)

**`src/components/MacroSummary.tsx` — full rewrite**
- White card design (not hero emerald block)
- Calorie progress bar: green < 70% · amber 70–90% · red > 90%
- "X kcal left" / "X kcal over" label in matching color
- Three macro bars (protein/carbs/fat) each with value, goal, and color-coded fill
- 700ms ease-out transition on bar widths

**`src/components/DailyLog.tsx` — full rewrite**
- Entries grouped by meal category in fixed order (Breakfast → Lunch → Dinner → Snack)
- Each category gets its own card with a colored header (amber/sky/violet/emerald)
- Category header shows item count and kcal subtotal
- Empty state: centered layout with muted icon text and helpful prompt

**`src/components/AddFoodTabs.tsx` — reworked**
- Meal category selector added above tab bar (4 pill buttons, auto-selected by time of day)
- Active category highlighted with emerald ring
- Divider between category selector and tab bar
- All colors updated to slate system

**`src/app/page.tsx` — reworked**
- `guessCurrentMeal()` auto-detects meal category from hour of day
- `SummarySkeleton` component: proper shimmer skeleton matching the real layout
- Header: app name left + "Daily Goal / 2000 kcal" right
- `postEntry` now passes `meal_category` to API

### Round 2 — Design Polish (frontend-design skill)

**`src/components/FoodCard.tsx`**
- Hover lift: `-translate-y-0.5 shadow-md border-emerald-200`
- 4-column stat footer: kcal | protein | carbs | fat — separated by dividers, color coded
- Labels below values for scannability

**`src/components/AiResultCard.tsx`**
- Same 4-column stat footer as FoodCard
- Added state shows inline SVG checkmark (not text "✓")
- Border turns emerald when added

**`src/components/FoodSearch.tsx`**
- SVG search icon (circle + line) replaces 🔍 emoji
- SVG clear button (×) replaces text character
- `pointer-events-none` on icon so input focus works correctly
- Empty state: two-line guidance text (no emoji)

**`src/components/AiTextSearch.tsx`**
- Error state: inline SVG alert icon (circle with `!`)
- All colors updated to slate
- `active:scale-95` on Analyze button

**`src/components/AiImageUpload.tsx`**
- Drop zone: `dragging` state tracked — border turns emerald, bg turns emerald-50, cursor becomes `cursor-copy`
- Inline SVG upload icon that changes color on drag
- Analyze button uses inline SVG search icon (not emoji)
- `active:scale-95` on all buttons

### Round 3 — Final Polish

**`src/app/layout.tsx`**
- Title updated to "NutriTrack — Daily Calorie & Macro Tracker"
- Body gets `bg-slate-50 text-slate-900` as baseline

**`src/app/globals.css`**
- CSS variable updated to `#f8fafc` (slate-50) background
- `scroll-behavior: smooth`
- Thin slate-colored webkit scrollbar (`6px`, rounded thumb)

---

## How the frontend-design Skill Verified Quality

The frontend-design skill reviewed the full component set against the "Refined Health Tech" benchmark — clean, precise, warm. Key verification points:

| Criterion | Status |
|-----------|--------|
| Real product feel (not tutorial) | ✅ White-card system, tabular nums, category grouping |
| Consistent spacing | ✅ Tailwind 4/5/6 units throughout, no ad-hoc values |
| Professional color palette | ✅ Slate base + emerald primary + semantic category colors |
| Good typography | ✅ Geist Sans, proper weight/size hierarchy, tabular-nums |
| Intuitive for first-time users | ✅ Auto category, clear section labels, guided empty states |
| Well-arranged | ✅ Goal → macros → add food → log — logical top-down flow |
| Mobile-first | ✅ All grids use `sm:` breakpoints, hidden labels at xs |
| Loading states | ✅ Skeleton that matches real layout geometry |
| Empty states | ✅ Centered, icon, two-line guidance copy |
| Smooth interactions | ✅ 200ms transitions, hover lift, active scale, bar animations |
| Error messages | ✅ SVG alert icon, red-50 bg, actionable copy |
