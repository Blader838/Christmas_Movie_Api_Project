const express = require('express');
const router = express.Router();
const directorDao = require('../../daos/api/directorDao');

// GET /api/directors
router.get('/', (req, res) => directorDao.findAll(res, 'director'));

// GET /api/directors/:id
// get director via id in database
router.get('/:id', (req, res) => directorDao.findById(res, 'director', req.params.id));

// GET /api/directors/:id/movies
// get all movies directed by director
router.get('/:id/movies', (req, res) =>
  directorDao.moviesByDirector(res, req.params.id)
);

// GET /api/directors/name/:name
// get a director by name
router.get('/name/:name', (req, res) =>
  directorDao.findByName(res, req.params.name)
);

module.exports = router;