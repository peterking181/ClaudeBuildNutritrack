'use client';

import { LogEntry } from '@/types';

interface Props {
  entry: LogEntry;
  onRemove: (id: number) => void;
}

export default function LogEntryRow({ entry, onRemove }: Props) {
  return (
    <div className="flex items-center gap-3 px-5 py-3.5 hover:bg-slate-50 group transition-colors">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-800 truncate">{entry.food_name}</p>
        <p className="text-xs text-slate-400 mt-0.5">{entry.serving_size}</p>
      </div>
      <div className="hidden sm:flex items-center gap-3 text-xs text-slate-400 tabular-nums shrink-0">
        <span>P {Math.round(entry.protein)}g</span>
        <span>C {Math.round(entry.carbs)}g</span>
        <span>F {Math.round(entry.fat)}g</span>
      </div>
      <span className="text-sm font-semibold text-slate-700 tabular-nums shrink-0 ml-1">
        {Math.round(entry.calories)} kcal
      </span>
      <button
        onClick={() => onRemove(entry.id)}
        className="w-6 h-6 flex items-center justify-center rounded-full text-slate-300 hover:text-red-400 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-all cursor-pointer shrink-0"
        title="Remove"
      >
        ×
      </button>
    </div>
  );
}
