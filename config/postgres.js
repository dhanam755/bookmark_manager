const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'bookmark_db',
    password: 'Jesu1981@',
    port: 5432,
});

pool.query(`
    CREATE TABLE IF NOT EXISTS bookmarks (
    id SERIAL PRIMARY KEY,
    title TEXT,
    url TEXT,
    category TEXT
)
`);

module.exports = pool;
