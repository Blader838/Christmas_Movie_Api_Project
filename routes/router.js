// The main api router
// express is used to group specific route stogether
// /api routes link directly to the table
// organizes the api endpoints
const express = require('express');
const router = express.Router();

router.use('/programs', require('./api/programRoute'));
router.use('/actors', require('./api/actorRoute'));
router.use('/directors', require('./api/directorRoute'));
router.use('/producers', require('./api/producerRoute'));
router.use('/platforms', require('./api/streamingPlatformRoute'));

module.exports = router;