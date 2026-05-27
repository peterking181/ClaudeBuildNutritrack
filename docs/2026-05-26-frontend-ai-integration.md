# Frontend AI Integration — 2026-05-26

## What Was Added

The "Add Food" section now has three modes accessible via a tab switcher:

| Tab | Label | How it works |
|-----|-------|--------------|
| ⚡ Quick Add | Preset list | Filter + click — unchanged from Phase 1 |
| 💬 Describe Meal | AI text | Type a description → Gemini returns components → add individually |
| 📷 Upload Photo | AI image | Upload/drop a photo → preview shown → Analyze → confirm & add items |

All entries save to the SQLite database identically to preset-food entries.

## New Components

| File | Purpose |
|------|---------|
| `AddFoodTabs.tsx` | Tab switcher containing all three input modes |
| `AiTextSearch.tsx` | Text input, loading state, error display, result grid |
| `AiImageUpload.tsx` | Drop zone, image preview, analyze button, result grid with Add All |
| `AiResultCard.tsx` | Shared result card for AI-identified foods; tracks added state |

## UX Details

### Loading states
- Text mode: "Asking AI…" with a spinning border inside the Analyze button; button disabled
- Image mode: "Analyzing photo…" with the same spinner; drop zone non-clickable

### Error messages
- Red banner with ⚠️ icon
- Covers: empty results, network failures, unsupported file types, API 502s
- Friendly copy — no raw error codes shown to the user

### Image flow
1. Click drop zone (or drag a file) → image preview replaces the placeholder
2. "Click to choose a different photo" hint shown under the preview
3. "Analyze Photo" button appears once a file is selected
4. Results show individual cards + "Add All" button when multiple items detected
5. Each card transitions from "+ Add" → "✓ Added" once clicked

### Text flow
1. Type free-form description → Enter or click Analyze
2. Results appear as a card grid below the input
3. Each item has its own "+ Add" button; no "Add All" (text items are less ambiguous than photo items, adding per-item is sufficient)

## Technical Decisions

### Single `postEntry(food: NutritionResult)` in page.tsx
`Food` is a structural superset of `NutritionResult` (adds only `id`). The API route does not store or use `id` in the INSERT — it only uses the macro fields. Unifying on `NutritionResult` removes the need to generate dummy ids on the client and keeps the submission path identical for both preset and AI results.

### `addFood` and `addAiResult` as thin wrappers
Both call `postEntry`. The two wrappers exist to satisfy the type contracts expected by `FoodCard` (`onAdd: (food: Food) => void`) and the AI components (`onAdd: (result: NutritionResult) => Promise<void>`).

### Tab state local to `AddFoodTabs`
The active tab isn't needed anywhere above, so it lives in the tab component. Switching tabs doesn't clear existing results within a tab.

### `Set<number>` for tracking added items
AiResultCard index is used as the key. Using a Set allows O(1) lookups and immutable updates without re-rendering the whole list.

### `URL.createObjectURL` for image preview
No server round-trip needed — the preview is created from the in-memory File object before any upload occurs. The object URL is revoked when a new file is selected to avoid memory leaks.

### Drag-and-drop in AiImageUpload
Handled with native `onDrop` / `onDragOver` events — no library needed. Only image files are accepted (checked via `file.type.startsWith('image/')`).

## What Was Not Done (Intentionally)

- **File size validation on the client**: not added; the server returns a 400/502 for bad uploads which the error banner catches
- **Retry button**: deferred; user can simply click Analyze again
- **Persisting AI results across tab switches**: tab state resets on switch, which is the expected behavior for a form-style input
