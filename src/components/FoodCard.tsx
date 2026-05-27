'use client';

import { Food } from '@/types';

interface Props {
  food: Food;
  onAdd: (food: Food) => void;
}

export default function FoodCard({ food, onAdd }: Props) {
  return (
    <div className="bg-white border border-slate-100 rounded-xl p-4 flex flex-col gap-3 hover:-translate-y-0.5 hover:shadow-md hover:border-emerald-200 transition-all duration-200">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-slate-800 text-sm leading-tight truncate">{food.name}</p>
          <p className="text-xs text-slate-400 mt-0.5">{food.servingSize}</p>
        </div>
        <button
          onClick={() => onAdd(food)}
          className="shrink-0 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white text-xs font-semibold rounded-lg px-3 py-1.5 transition-all cursor-pointer"
        >
          + Add
        </button>
      </div>

      <div className="flex items-center border-t border-slate-50 pt-2.5">
        <StatCol label="kcal" value={food.calories} color="text-slate-800" bold />
        <div className="w-px h-6 bg-slate-100 shrink-0" />
        <StatCol label="protein" value={food.protein} suffix="g" color="text-sky-600" />
        <div className="w-px h-6 bg-slate-100 shrink-0" />
        <StatCol label="carbs" value={food.carbs} suffix="g" color="text-violet-600" />
        <div className="w-px h-6 bg-slate-100 shrink-0" />
        <StatCol label="fat" value={food.fat} suffix="g" color="text-amber-600" />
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
