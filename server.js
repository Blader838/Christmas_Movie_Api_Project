// Head of the app, the brain behind it all
// node server.js begins the server and requires it to use various modules for their specific purposes
// Helmet is for security purposes, CORS allows access on webpage, Express allows data parsing
// Allows usage of EJS for viewing pages
// sets API related routes to /api
// Also defines what the different web page routes will be, from / alone for the main page, to /movies to receive data via dao files and utilize ejs
// /add-actor is used for the page to post a new actor to the database
// also handles 404 errors
// chills on standard port of 3000
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const path = require('path');
const con = require('./config/dbconfig');
const programDao = require('./daos/api/programDao');
const actorDao = require('./daos/api/actorDao');

const app = express();

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net"],
      imgSrc: ["'self'", "data:", "http:", "https:"],
      fontSrc: ["'self'", "https://cdn.jsdelivr.net"]
    }
  }
}));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// EJS for viewing pages
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// for API, 3000/api
app.use('/api', require('./routes/router'));

// for webpage
app.get('/', (req, res) => res.render('pages/index'));

app.get('/movies', (req, res) => {
  programDao.getAllWithDetails((err, movies) => {
    if (err) return res.status(500).send('Database error');
    res.render('pages/movies', { movies: movies || [] });
  });
});

app.get('/movie/:id', (req, res) => {
  programDao.getByIdWithDetails(req.params.id, (err, movie) => {
    if (err || !movie || movie.length === 0) {
      return res.status(404).render('pages/404');
    }
    res.render('pages/movie', { movie: movie[0] });
  });
});

app.get('/director/:id', (req, res) => {
  const directorId = req.params.id;
  con.execute('SELECT name FROM director WHERE director_id = ?', [directorId], (err, rows) => {
    if (err || rows.length === 0) return res.status(404).render('pages/404');
    res.render('pages/director', { id: directorId, directorName: rows[0].name });
  });
});

app.get('/producer/:id', (req, res) => {
  const producerId = req.params.id;
  con.execute('SELECT name FROM producer WHERE producer_id = ?', [producerId], (err, rows) => {
    if (err || rows.length === 0) return res.status(404).render('pages/404');
    res.render('pages/producer', { id: producerId, producerName: rows[0].name });
  });
});

app.get('/add-actor', (req, res) => res.render('pages/add-actor'));
app.post('/api/actors', (req, res) => actorDao.create(req, res));

// error 404
app.use((req, res) => res.status(404).render('pages/404'));

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});