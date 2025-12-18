const express = require('express');
const router = express.Router();
const programDao = require('../../daos/api/programDao');

router.use((req, res, next) => {
  res.setHeader('Content-Type', 'application/json');
  next();
});

// GET /api/programs
// Shows all movies/programs in api
router.get(['/', ''], (req, res) => {
  programDao.getAllWithDetails((err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// GET /api/programs/id
// Gives full details for individual movie
router.get('/:id', (req, res) => {
  programDao.getByIdWithDetails(req.params.id, (err, rows) => {
    if (err || rows.length === 0) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  });
});

// GET /api/programs/producer/id
// Gives movies with specific producer_id
router.get('/producer/:id', (req, res) => {
  programDao.findByProducer(req.params.id, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

module.exports = router;