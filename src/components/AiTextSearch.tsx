'use client';

import { useState } from 'react';
import { NutritionResult } from '@/types';
import AiResultCard from './AiResultCard';

interface Props {
  onAdd: (result: NutritionResult) => Promise<void>;
}

function Spinner() {
  return (
    <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin shrink-0" />
  );
}

function AlertIcon() {
  return (
    <svg className="w-4 h-4 mt-0.5 shrink-0 text-red-400" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 5v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="8" cy="11.5" r="0.75" fill="currentColor" />
    </svg>
  );
}

export default function AiTextSearch({ onAdd }: Props) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<NutritionResult[]>([]);
  const [added, setAdded] = useState<Set<number>>(new Set());

  const analyze = async () => {
    const trimmed = query.trim();
    if (!trimmed || loading) return;

    setLoading(true);
    setError(null);
    setResults([]);
    setAdded(new Set());

    try {
      const res = await fetch('/api/ai/text', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: trimmed }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Analysis failed');
      if (!data.foods?.length)
        throw new Error('No foods detected. Try describing your meal differently.');
      setResults(data.foods);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (result: NutritionResult, index: number) => {
    await onAdd(result);
    setAdded(prev => new Set([...prev, index]));
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && analyze()}
          placeholder="e.g. grilled chicken with rice and a side salad…"
          disabled={loading}
          className="flex-1 px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent text-sm disabled:opacity-60 transition-shadow"
        />
        <button
          onClick={analyze}
          disabled={loading || !query.trim()}
          className="shrink-0 flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 text-white text-sm font-semibold rounded-xl px-5 py-3 transition-all cursor-pointer"
        >
          {loading ? (
            <>
              <Spinner /> Asking AI…
            </>
          ) : (
            'Analyze'
          )}
        </button>
      </div>

      {error && (
        <div className="flex items-start gap-3 bg-red-50 border border-red-100 text-red-700 text-sm rounded-xl px-4 py-3">
          <AlertIcon />
          <span>{error}</span>
        </div>
      )}

      {results.length > 0 && (
        <div className="flex flex-col gap-3">
          <p className="text-xs text-slate-400">
            Found {results.length} {results.length === 1 ? 'item' : 'items'} — add what you want
            to your log
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {results.map((result, i) => (
              <AiResultCard
                key={i}
                result={result}
                onAdd={() => handleAdd(result, i)}
                added={added.has(i)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
