'use client';

import { NutritionResult } from '@/types';

interface Props {
  result: NutritionResult;
  onAdd: () => void;
  added?: boolean;
}

function CheckIcon() {
  return (
    <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
      <path
        d="M2 6l3 3 5-5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function AiResultCard({ result, onAdd, added = false }: Props) {
  return (
    <div
      className={`bg-white border rounded-xl p-4 flex flex-col gap-3 transition-all duration-200 ${
        added
          ? 'border-emerald-200 shadow-sm'
          : 'border-slate-100 hover:-translate-y-0.5 hover:shadow-md hover:border-emerald-200'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-slate-800 text-sm leading-tight truncate">
            {result.name}
          </p>
          <p className="text-xs text-slate-400 mt-0.5">{result.servingSize}</p>
        </div>
        <button
          onClick={onAdd}
          disabled={added}
          className={`shrink-0 flex items-center gap-1 text-xs font-semibold rounded-lg px-3 py-1.5 transition-all active:scale-95 ${
            added
              ? 'bg-emerald-100 text-emerald-700 cursor-default'
              : 'bg-emerald-500 hover:bg-emerald-600 text-white cursor-pointer'
          }`}
        >
          {added ? (
            <>
              <CheckIcon />
              Added
            </>
          ) : (
            '+ Add'
          )}
        </button>
      </div>

      <div className="flex items-center border-t border-slate-50 pt-2.5">
        <StatCol label="kcal" value={result.calories} color="text-slate-800" bold />
        <div className="w-px h-6 bg-slate-100 shrink-0" />
        <StatCol label="protein" value={result.protein} suffix="g" color="text-sky-600" />
        <div className="w-px h-6 bg-slate-100 shrink-0" />
        <StatCol label="carbs" value={result.carbs} suffix="g" color="text-violet-600" />
        <div className="w-px h-6 bg-slate-100 shrink-0" />
        <StatCol label="fat" value={result.fat} suffix="g" color="text-amber-600" />
      </div>
    </div>
  );
}

function StatCol({
  label,
  value,
  suffix = '',
  color,
  bold,
}: {
  label: string;
  value: number;
  suffix?: string;
  color: string;
  bold?: boolean;
}) {
  return (
    <div className="flex-1 flex flex-col items-center gap-0.5">
      <span className={`text-xs tabular-nums ${bold ? 'font-bold' : 'font-semibold'} ${color}`}>
        {value}{suffix}
      </span>
      <span className="text-[10px] text-slate-400 leading-none">{label}</span>
    </div>
  );
}
