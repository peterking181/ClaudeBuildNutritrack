import Database from 'better-sqlite3';
import path from 'path';

const dbPath = process.env.DATABASE_PATH || path.join(process.cwd(), 'food-log.db');

const db = new Database(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS food_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    food_name TEXT NOT NULL,
    calories REAL NOT NULL,
    protein REAL NOT NULL,
    carbs REAL NOT NULL,
    fat REAL NOT NULL,
    serving_size TEXT NOT NULL,
    date TEXT NOT NULL,
    added_at TEXT NOT NULL,
    meal_category TEXT NOT NULL DEFAULT 'Snack'
  )
`);

// Migrate existing databases that don't have meal_category column
try {
  db.exec(`ALTER TABLE food_log ADD COLUMN meal_category TEXT NOT NULL DEFAULT 'Snack'`);
} catch {
  // Column already exists — safe to ignore
}

export default db;
