'use client';

import { useState } from 'react';
import { Food } from '@/types';
import { FOODS } from '@/lib/foods';
import FoodCard from './FoodCard';

interface Props {
  onAdd: (food: Food) => void;
}

function SearchIcon() {
  return (
    <svg className="w-4 h-4 text-slate-400" viewBox="0 0 16 16" fill="none">
      <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ClearIcon() {
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 14 14" fill="none">
      <path
        d="M2 2l10 10M12 2L2 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function FoodSearch({ onAdd }: Props) {
  const [query, setQuery] = useState('');

  const filtered = query.trim()
    ? FOODS.filter(f => f.name.toLowerCase().includes(query.toLowerCase()))
    : FOODS;

  return (
    <div className="flex flex-col gap-4">
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
          <SearchIcon />
        </div>
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search foods…"
          className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-200 bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent text-sm transition-shadow"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
          >
            <ClearIcon />
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center py-10 text-center">
          <p className="text-sm font-medium text-slate-500">
            No results for &ldquo;{query}&rdquo;
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Try a different keyword, or use the AI tab to describe your meal
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {filtered.map(food => (
            <FoodCard key={food.id} food={food} onAdd={onAdd} />
          ))}
        </div>
      )}
    </div>
  );
}
