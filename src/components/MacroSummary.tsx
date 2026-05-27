'use client';

import { LogEntry } from '@/types';

interface Props {
  entries: LogEntry[];
  dailyGoal: number;
}

const MACRO_GOALS = { protein: 150, carbs: 200, fat: 65 };

export default function MacroSummary({ entries, dailyGoal }: Props) {
  const totals = entries.reduce(
    (acc, e) => ({
      calories: acc.calories + e.calories,
      protein: acc.protein + e.protein,
      carbs: acc.carbs + e.carbs,
      fat: acc.fat + e.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  const r = (n: number) => Math.round(n * 10) / 10;
  const calConsumed = Math.round(totals.calories);
  const calPct = Math.min((calConsumed / dailyGoal) * 100, 100);
  const remaining = Math.max(dailyGoal - calConsumed, 0);
  const isOver = calConsumed > dailyGoal;

  const barColor =
    calPct < 70 ? 'bg-emerald-500' : calPct < 90 ? 'bg-amber-400' : 'bg-red-500';

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col gap-5">
      {/* Calorie row */}
      <div className="flex flex-col gap-2">
        <div className="flex items-end justify-between">
          <div className="flex items-end gap-1.5">
            <span className="text-4xl font-bold text-slate-900 tabular-nums leading-none">
              {calConsumed}
            </span>
            <span className="text-slate-400 text-sm mb-0.5">/ {dailyGoal} kcal</span>
          </div>
          <span
            className={`text-sm font-medium ${isOver ? 'text-red-500' : 'text-emerald-600'}`}
          >
            {isOver
              ? `${calConsumed - dailyGoal} kcal over`
              : `${remaining} kcal left`}
          </span>
        </div>
        <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ease-out ${barColor}`}
            style={{ width: `${calPct}%` }}
          />
        </div>
      </div>

      {/* Macro bars */}
      <div className="grid grid-cols-3 gap-4 pt-1">
        <MacroBar
          label="Protein"
          value={r(totals.protein)}
          goal={MACRO_GOALS.protein}
          barColor="bg-sky-400"
          labelColor="text-sky-600"
        />
        <MacroBar
          label="Carbs"
          value={r(totals.carbs)}
          goal={MACRO_GOALS.carbs}
          barColor="bg-violet-400"
          labelColor="text-violet-600"
        />
        <MacroBar
          label="Fat"
          value={r(totals.fat)}
          goal={MACRO_GOALS.fat}
          barColor="bg-amber-400"
          labelColor="text-amber-600"
        />
      </div>
    </div>
  );
}

function MacroBar({
  label,
  value,
  goal,
  barColor,
  labelColor,
}: {
  label: string;
  value: number;
  goal: number;
  barColor: string;
  labelColor: string;
}) {
  const pct = Math.min((value / goal) * 100, 100);
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-500">{label}</span>
        <span className={`text-xs font-semibold tabular-nums ${labelColor}`}>
          {value}g
        </span>
      </div>
      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${barColor}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-xs text-slate-400">{goal}g goal</span>
    </div>
  );
}
