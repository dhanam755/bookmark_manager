const db = require('../config/sqlite');
const pool = require('../config/postgres');

exports.syncBookmarks = async (req, res) => {
  db.all(`SELECT * FROM bookmarks WHERE is_synced = 0`, async (err, rows) => {
    if (err) return res.status(500).json(err);

        try {
        for (let b of rows) {
            await pool.query(
            `INSERT INTO bookmarks (title, url, category)
            VALUES ($1, $2, $3)`,
            [b.title, b.url, b.category]
            );

            db.run(`UPDATE bookmarks SET is_synced = 1 WHERE id = ?`, [b.id]);
        }

        res.json({ message: 'Sync completed', synced: rows.length });
        } catch (error) {
        res.status(500).json(error);
        }
    });
};
