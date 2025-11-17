import type { SQLTagStore } from 'node:sqlite'
import { DatabaseSync } from 'node:sqlite'

const database = new DatabaseSync(`${import.meta.dirname}/../../subsurface.db`)
database.createTagStore()

export function getStorage(): SQLTagStore {
  return database.createTagStore()
}

export function setup() {
  database.exec(`
    CREATE TABLE IF NOT EXISTS dives (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        timestamp NUMBER,
        title TEXT,
        location TEXT,
        duration NUMBER,
        data TEXT
    );
    `)
}
