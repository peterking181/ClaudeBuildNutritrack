'use client';

import { useEffect, useState, useCallback } from 'react';
import { Food, LogEntry, MealCategory, NutritionResult } from '@/types';
import MacroSummary from '@/components/MacroSummary';
import AddFoodTabs from '@/components/AddFoodTabs';
import DailyLog from '@/components/DailyLog';

const DAILY_GOAL = 2000;

function guessCurrentMeal(): MealCategory {
  const h = new Date().getHours();
  if (h < 11) return 'Breakfast';
  if (h < 15) return 'Lunch';
  if (h < 20) return 'Dinner';
  return 'Snack';
}

function SummarySkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col gap-5 animate-pulse">
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-end">
          <div className="h-10 w-36 bg-slate-100 rounded-lg" />
          <div className="h-4 w-24 bg-slate-100 rounded" />
        </div>
        <div className="h-2.5 bg-slate-100 rounded-full" />
      </div>
      <div className="grid grid-cols-3 gap-4">
        {[0, 1, 2].map(i => (
          <div key={i} className="flex flex-col gap-2">
            <div className="flex justify-between">
              <div className="h-3 w-12 bg-slate-100 rounded" />
              <div className="h-3 w-8 bg-slate-100 rounded" />
            </div>
            <div className="h-1.5 bg-slate-100 rounded-full" />
            <div className="h-3 w-14 bg-slate-100 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const [entries, setEntries] = useState<LogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<MealCategory>(guessCurrentMeal());

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  const fetchLog = useCallback(async () => {
    try {
      const res = await fetch('/api/log');
      const data = await res.json();
      setEntries(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLog();
  }, [fetchLog]);

  const postEntry = async (food: NutritionResult, category: MealCategory) => {
    const res = await fetch('/api/log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ food, meal_category: category }),
    });
    if (res.ok) {
      const newEntry: LogEntry = await res.json();
      setEntries(prev => [...prev, newEntry]);
    }
  };

  const addFood = (food: Food) => postEntry(food, selectedCategory);
  const addAiResult = (result: NutritionResult) => postEntry(result, selectedCategory);

  const removeEntry = async (id: number) => {
    const res = await fetch(`/api/log/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setEntries(prev => prev.filter(e => e.id !== id));
    }
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 pt-8 pb-16 flex flex-col gap-6">

        {/* Header */}
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">NutriTrack</h1>
            <p className="text-xs text-slate-400 mt-0.5">{today}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-400">Daily Goal</p>
            <p className="text-sm font-semibold text-slate-700 tabular-nums">{DAILY_GOAL} kcal</p>
          </div>
        </header>

        {/* Summary */}
        {loading ? (
          <SummarySkeleton />
        ) : (
          <MacroSummary entries={entries} dailyGoal={DAILY_GOAL} />
        )}

        {/* Add Food */}
        <section className="flex flex-col gap-3">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            Add Food
          </h2>
          <AddFoodTabs
            onAddPreset={addFood}
            onAddAi={addAiResult}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </section>

        {/* Daily Log */}
        <DailyLog entries={entries} onRemove={removeEntry} />
      </div>
    </main>
  );
}
