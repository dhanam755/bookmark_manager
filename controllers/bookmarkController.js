const db = require('../config/sqlite');
exports.addBookmark = (req, res) => {
    const { title, url, category } = req.body;

db.run(
    `INSERT INTO bookmarks (title, url, category) VALUES (?, ?, ?)`,
    [title, url, category],
    function (err) {
        if (err) return res.status(500).json(err);
        res.json({ message: 'Bookmark added', id: this.lastID });
    }
);
};
exports.getBookmarks = (req, res) => {
  db.all(`SELECT * FROM bookmarks`, [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
});
};
exports.updateBookmark = (req, res) => {
const { id } = req.params;
const { title, url, category } = req.body;

db.run(
    `UPDATE bookmarks SET title=?, url=?, category=?, is_synced=0 WHERE id=?`,
    [title, url, category, id],
    (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Bookmark updated' });
    }
    );
};

// DELETE
exports.deleteBookmark = (req, res) => {
const { id } = req.params;

db.run(`DELETE FROM bookmarks WHERE id=?`, [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Bookmark deleted' });
    });
};
