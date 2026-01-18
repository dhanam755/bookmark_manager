const express = require('express');
const router = express.Router();

const {
    addBookmark,
    getBookmarks,
    updateBookmark,
    deleteBookmark
} = require('../controllers/bookmarkController');

router.post('/', addBookmark);
router.get('/', getBookmarks);
router.put('/:id', updateBookmark);
router.delete('/:id', deleteBookmark);

module.exports = router;
