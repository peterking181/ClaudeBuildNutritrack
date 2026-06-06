import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

let _db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (_db) return _db;

  const dbPath = process.env.DATABASE_PATH || path.join(process.cwd(), 'food-log.db');

  const dir = path.dirname(dbPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  _db = new Database(dbPath);

  _db.exec(`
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

  try {
    _db.exec(`ALTER TABLE food_log ADD COLUMN meal_category TEXT NOT NULL DEFAULT 'Snack'`);
  } catch {
    // Column already exists
  }

  return _db;
}
