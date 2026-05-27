'use client';

import { useState } from 'react';
import { Food, MealCategory, NutritionResult } from '@/types';
import FoodSearch from './FoodSearch';
import AiTextSearch from './AiTextSearch';
import AiImageUpload from './AiImageUpload';

interface Props {
  onAddPreset: (food: Food) => Promise<void>;
  onAddAi: (result: NutritionResult) => Promise<void>;
  selectedCategory: MealCategory;
  onCategoryChange: (cat: MealCategory) => void;
}

const TABS = [
  { id: 'quick', label: 'Quick Add', icon: '⚡' },
  { id: 'text',  label: 'Describe',  icon: '💬' },
  { id: 'photo', label: 'Photo',     icon: '📷' },
] as const;

const MEAL_CATEGORIES: { id: MealCategory; icon: string }[] = [
  { id: 'Breakfast', icon: '☀️' },
  { id: 'Lunch',     icon: '🥗' },
  { id: 'Dinner',    icon: '🌙' },
  { id: 'Snack',     icon: '🍎' },
];

type TabId = (typeof TABS)[number]['id'];

export default function AddFoodTabs({
  onAddPreset,
  onAddAi,
  selectedCategory,
  onCategoryChange,
}: Props) {
  const [active, setActive] = useState<TabId>('quick');

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex flex-col gap-5">
      {/* Meal category selector */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
          Adding to
        </span>
        <div className="grid grid-cols-4 gap-2">
          {MEAL_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={`flex items-center justify-center gap-1.5 text-xs font-medium rounded-xl py-2.5 transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                  : 'bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-700'
              }`}
            >
              <span className="text-sm leading-none">{cat.icon}</span>
              <span className="hidden sm:inline">{cat.id}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-slate-100" />

      {/* Tab bar */}
      <div className="flex gap-1 bg-slate-100 rounded-xl p-1">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={`flex-1 flex items-center justify-center gap-1.5 text-sm font-medium rounded-lg px-3 py-2 transition-all cursor-pointer ${
              active === tab.id
                ? 'bg-white text-slate-800 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <span>{tab.icon}</span>
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab content */}
      {active === 'quick' && <FoodSearch onAdd={onAddPreset} />}
      {active === 'text' && (
        <div className="flex flex-col gap-3">
          <p className="text-xs text-slate-400">
            Describe what you ate — AI will estimate the calories and macros.
          </p>
          <AiTextSearch onAdd={onAddAi} />
        </div>
      )}
      {active === 'photo' && (
        <div className="flex flex-col gap-3">
          <p className="text-xs text-slate-400">
            Upload a photo of your meal — AI will identify foods and estimate portions.
          </p>
          <AiImageUpload onAdd={onAddAi} />
        </div>
      )}
    </div>
  );
}
