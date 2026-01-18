const express = require('express');
const cors = require('cors');

const bookmarkRoutes = require('./routes/bookmarkRoutes');
const syncService = require('./services/syncService');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use('/bookmarks', bookmarkRoutes);
app.post('/sync', syncService.syncBookmarks);

app.get('/', (req, res) => {
  res.send('Bookmark Manager API Running');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
