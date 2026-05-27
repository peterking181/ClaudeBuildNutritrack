'use client';

import { LogEntry, MealCategory } from '@/types';
import LogEntryRow from './LogEntryRow';

const MEAL_ORDER: MealCategory[] = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];

const CATEGORY_META: Record<MealCategory, { icon: string; color: string; bg: string; border: string }> = {
  Breakfast: { icon: '☀️', color: 'text-amber-700', bg: 'bg-amber-50', border: 'border-amber-100' },
  Lunch:     { icon: '🥗', color: 'text-sky-700',   bg: 'bg-sky-50',   border: 'border-sky-100'   },
  Dinner:    { icon: '🌙', color: 'text-violet-700', bg: 'bg-violet-50', border: 'border-violet-100' },
  Snack:     { icon: '🍎', color: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-100' },
};

interface Props {
  entries: LogEntry[];
  onRemove: (id: number) => void;
}

export default function DailyLog({ entries, onRemove }: Props) {
  const grouped = MEAL_ORDER.reduce<Record<MealCategory, LogEntry[]>>(
    (acc, cat) => {
      acc[cat] = entries.filter(e => e.meal_category === cat);
      return acc;
    },
    { Breakfast: [], Lunch: [], Dinner: [], Snack: [] }
  );

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-400">
        Today&apos;s Log
        {entries.length > 0 && (
          <span className="ml-2 font-normal normal-case tracking-normal text-slate-300">
            {entries.length} {entries.length === 1 ? 'item' : 'items'}
          </span>
        )}
      </h2>

      {entries.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 p-12 flex flex-col items-center text-center">
          <div className="text-5xl mb-3 opacity-60">🍽️</div>
          <p className="text-sm font-medium text-slate-500">No meals logged yet</p>
          <p className="text-xs text-slate-400 mt-1">
            Use the form above to log your first meal today
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {MEAL_ORDER.map(cat => {
            const group = grouped[cat];
            if (group.length === 0) return null;
            const meta = CATEGORY_META[cat];
            const groupCals = Math.round(group.reduce((s, e) => s + e.calories, 0));

            return (
              <div
                key={cat}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden"
              >
                {/* Category header */}
                <div
                  className={`${meta.bg} ${meta.border} border-b px-5 py-3 flex items-center justify-between`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-base leading-none">{meta.icon}</span>
                    <span className={`text-sm font-semibold ${meta.color}`}>{cat}</span>
                    <span className={`text-xs ${meta.color} opacity-60`}>
                      · {group.length} {group.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-slate-600 tabular-nums">
                    {groupCals} kcal
                  </span>
                </div>

                {/* Entries */}
                <div className="divide-y divide-slate-50">
                  {group.map(entry => (
                    <LogEntryRow key={entry.id} entry={entry} onRemove={onRemove} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
