import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { MealCategory, NutritionResult } from '@/types';

export const dynamic = 'force-dynamic';

function todayDate(): string {
  return new Date().toISOString().split('T')[0];
}

export function GET() {
  const db = getDb();
  const entries = db
    .prepare('SELECT * FROM food_log WHERE date = ? ORDER BY added_at ASC')
    .all(todayDate());
  return NextResponse.json(entries);
}

export async function POST(req: NextRequest) {
  const db = getDb();
  const body: { food: NutritionResult; meal_category: MealCategory } = await req.json();
  const { food, meal_category = 'Snack' } = body;

  const stmt = db.prepare(`
    INSERT INTO food_log (food_name, calories, protein, carbs, fat, serving_size, date, added_at, meal_category)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const result = stmt.run(
    food.name,
    food.calories,
    food.protein,
    food.carbs,
    food.fat,
    food.servingSize,
    todayDate(),
    new Date().toISOString(),
    meal_category
  );

  const entry = db.prepare('SELECT * FROM food_log WHERE id = ?').get(result.lastInsertRowid);
  return NextResponse.json(entry, { status: 201 });
}
