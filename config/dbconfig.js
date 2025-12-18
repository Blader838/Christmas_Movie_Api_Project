// Uses mysql to connect database with other files
// con(for connection) is exported so it can be used for various queries
// In simple terms, it builds a bridge between the database filled with information and the rest of the app

const mysql = require('mysql2');

const con = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'christmas_movies'
});

con.connect((err) => {
  if (err) throw err;
  console.log('mysql connected');
});

module.exports = con;