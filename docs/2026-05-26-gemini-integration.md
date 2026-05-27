# Gemini API Integration — 2026-05-26

## What Was Added

Two new server-side API routes that use the Gemini API for AI-powered nutrition lookup:

| Route | Method | Input | Output |
|-------|--------|-------|--------|
| `/api/ai/text` | POST | `{ query: string }` | `{ foods: NutritionResult[] }` |
| `/api/ai/image` | POST | `FormData { image: File }` | `{ foods: NutritionResult[] }` |

A shared `NutritionResult` type was added to `src/types/index.ts`.
A Gemini client utility was added at `src/lib/gemini.ts`.

Frontend was not modified — these routes are ready to be wired up in the next phase.

## Response Shape

Both routes return the same structure:

```json
{
  "foods": [
    {
      "name": "Grilled Chicken Breast",
      "calories": 250,
      "protein": 45,
      "carbs": 0,
      "fat": 6,
      "servingSize": "150g"
    }
  ]
}
```

Composite meals are automatically decomposed into individual components (e.g. "grilled chicken with rice and salad" → 4 separate items).

## Technical Decisions

### Model: `gemini-2.5-flash-lite`
Chosen per requirement. Fast and cost-efficient for nutrition queries. The model name is passed as a string to the SDK, so upgrading to a different model is a one-line change in `src/lib/gemini.ts`.

### SDK: `@google/generative-ai`
Stable, well-documented Node.js SDK for the Gemini API. Installed as a runtime dependency.

### `responseMimeType: 'application/json'`
Set in `generationConfig` on both routes. This instructs Gemini to return valid JSON directly, eliminating the need to strip markdown code fences from the response before parsing.

### Shared `gemini.ts` utility
Both routes use `analyzeTextQuery` and `analyzeImage` exported from `src/lib/gemini.ts`. The API key check and model instantiation happen once per request in the utility, not duplicated in each route.

### Image handling via `req.formData()`
Native Next.js App Router API — no `multer` or `formidable` needed. The uploaded `Blob` is converted to a base64 string and sent to Gemini as an `inlineData` part.

### Allowed image types
`jpeg`, `png`, `webp`, `gif`, `heic` — the types supported by the Gemini vision API. The route returns a 400 error for unsupported types.

### Error strategy
- 400 for client errors (missing/empty fields, unsupported image type)
- 502 for Gemini API failures (network, quota, parse error)
- No retries; the frontend will handle retry UX in a later phase

## What Was Not Done (Intentionally)

- **Frontend integration**: deferred to the next phase per the prompt
- **Caching Gemini responses**: not needed yet; can add a SQLite cache layer later if costs become a concern
- **Rate limiting**: not added; single-user local app, no risk of abuse
- **Streaming**: not used; the structured JSON response requires a complete response before parsing

## Files Changed

| File | Change |
|------|--------|
| `src/types/index.ts` | Added `NutritionResult` interface |
| `src/lib/gemini.ts` | New — Gemini client + `analyzeTextQuery` + `analyzeImage` |
| `src/app/api/ai/text/route.ts` | New — POST handler for text queries |
| `src/app/api/ai/image/route.ts` | New — POST handler for image uploads |
| `package.json` | Added `@google/generative-ai` dependency |
