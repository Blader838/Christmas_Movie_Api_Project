const express = require('express');
const router = express.Router();
const producerDao = require('../../daos/api/producerDao');

// GET /api/producers
router.get('/', (req, res) => producerDao.findAll(res, 'producer'));

// GET /api/producers/:id
// get producer by id in db
router.get('/:id', (req, res) => producerDao.findById(res, 'producer', req.params.id));

// GET /api/producers/:id/movies
// get all movies made by producer
router.get('/:id/movies', (req, res) =>
  producerDao.moviesByProducer(res, req.params.id)
);

// GET /api/producers/name/:name
// get producer by name
router.get('/name/:name', (req, res) =>
  producerDao.findByName(res, req.params.name)
);

module.exports = router;