const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '../database/bookmarks.db');

const db = new sqlite3.Database(dbPath, (err) => {
if (err) {
    console.error(err);
} else {
    console.log('SQLite connected');
}
});

db.run(`
CREATE TABLE IF NOT EXISTS bookmarks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    url TEXT,
    category TEXT,
    is_synced INTEGER DEFAULT 0
)
`);

module.exports = db;
