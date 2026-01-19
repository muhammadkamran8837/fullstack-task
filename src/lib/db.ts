import Database from 'better-sqlite3';
import path from 'path';
import { UserProfile } from './types';

const dbPath = path.join(process.cwd(), 'library.db');

let db: Database.Database | null = null;

function getDb(): Database.Database {
  if (!db) {
    db = new Database(dbPath);
    initializeDb(db);
  }
  return db;
}

function initializeDb(database: Database.Database): void {
  database.exec(`
    CREATE TABLE IF NOT EXISTS user_profile (
      id INTEGER PRIMARY KEY DEFAULT 1,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      favorite_genres TEXT NOT NULL DEFAULT '[]',
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Insert default user if not exists
  const existingUser = database.prepare('SELECT id FROM user_profile WHERE id = 1').get();
  if (!existingUser) {
    database.prepare(`
      INSERT INTO user_profile (id, name, email, favorite_genres, updated_at)
      VALUES (1, 'Library User', 'user@library.com', '["fiction", "science fiction"]', datetime('now'))
    `).run();
  }
}

export function getProfile(): UserProfile {
  const db = getDb();
  const row = db.prepare('SELECT * FROM user_profile WHERE id = 1').get() as {
    id: number;
    name: string;
    email: string;
    favorite_genres: string;
    updated_at: string;
  };

  return {
    id: row.id,
    name: row.name,
    email: row.email,
    favoriteGenres: JSON.parse(row.favorite_genres),
    updatedAt: row.updated_at
  };
}

export function updateProfile(data: { name: string; email: string; favoriteGenres: string[] }): UserProfile {
  const db = getDb();
  
  db.prepare(`
    UPDATE user_profile 
    SET name = ?, email = ?, favorite_genres = ?, updated_at = datetime('now')
    WHERE id = 1
  `).run(data.name, data.email, JSON.stringify(data.favoriteGenres));

  return getProfile();
}
