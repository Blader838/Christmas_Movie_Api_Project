const express = require('express');
const router = express.Router();
const streamingPlatformDao = require('../../daos/api/streamingPlatformDao');

// GET /api/platforms
router.get('/', (req, res) => streamingPlatformDao.findAll(res, 'streaming_platform'));

// GET /api/platforms/:id
// show streaming platform by id in db
router.get('/:id', (req, res) => streamingPlatformDao.findById(res, 'streaming_platform', req.params.id));

// GET /api/platforms/:id/movies
// all movies on specific platform
router.get('/:id/movies', (req, res) =>
  streamingPlatformDao.moviesOnPlatform(res, req.params.id)
);

// GET /api/platforms/name/:name
// show platform by name
router.get('/name/:name', (req, res) =>
  streamingPlatformDao.findByName(res, req.params.name)
);

module.exports = router;