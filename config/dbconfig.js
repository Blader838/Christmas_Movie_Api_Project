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