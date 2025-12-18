const express = require('express');
const router = express.Router();
const actorDao = require('../../daos/api/actorDao');
const con = require('../../config/dbconfig');

// GET /api/actors
router.get('/', (req, res) => actorDao.findAll(res, 'actor'));

// GET /api/actors/:id
// get actor via their id in database
router.get('/:id', (req, res) => actorDao.findById(res, 'actor', req.params.id));

// GET /api/actors/program/:programId
// shows actors in movie
router.get('/program/:programId', (req, res) =>
  actorDao.findByProgram(res, req.params.programId)
);

// GET /api/actors/lastname/:name
// search via last name
router.get('/lastname/:name', (req, res) =>
  actorDao.findByLastName(res, req.params.name)
);

// POST /api/actors
// adds new actor
router.post('/', (req, res) => actorDao.create(req, res));

module.exports = router;