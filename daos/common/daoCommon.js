// Reusable calls for all sections of the database
// Uses the connection with database(dbconfig) to run mysql commands(con.execute)
// Then takes the response and sends to queryAction
// queryAction transcribes the data into json
// Sort of like getting subtitles for a movie/show in a different language? Not sure of the best euphamism for this
const con = require('../../config/dbconfig');
const { queryAction } = require('../../helpers/queryAction');

const daoCommon = {
  // Finds all data from any specific table in database
  // Uses queryAction to execute sql commands to retrieve data
  findAll: (res, table) => {
    con.execute(`SELECT * FROM ${table}`, (error, rows) => {
      queryAction(res, error, rows);
    });
  },

  // Finds data from a table by its id within said table
  findById: (res, table, id) => {
    con.execute(`SELECT * FROM ${table} WHERE ${table}_id = ?`, [id], (error, rows) => {
      queryAction(res, error, rows);
    });
  },

  // Counts total number of entries within a table
  countAll: (res, table) => {
    con.execute(`SELECT COUNT(*) AS total_count FROM ${table}`, (error, rows) => {
      queryAction(res, error, rows);
    });
  },

  // Searches table for specific string values, LIKE %${value}% allows search to be non case-sensitive 
  search: (res, table, field, value) => {
    con.execute(`SELECT * FROM ${table} WHERE ${field} LIKE ?`, [`%${value}%`], (error, rows) => {
      queryAction(res, error, rows);
    });
  },

  // Sort method in table by specific field
  sort: (res, table, field) => {
    con.execute(`SELECT * FROM ${table} ORDER BY ${field}`, (error, rows) => {
      queryAction(res, error, rows);
    });
  },

  // Creates new entry in a table using object keys
  create: (res, table, data) => {
    const fields = Object.keys(data).join(', ');
    const placeholders = Object.keys(data).fill('?').join(', ');
    const values = Object.values(data);
    con.execute(`INSERT INTO ${table} (${fields}) VALUES (${placeholders})`, values, (error, result) => {
      if (error) return res.status(500).json({ error: error.message });
      res.json({ message: 'Created', id: result.insertId });
    });
  },

  // Updates a data entry in a table using its id
  update: (res, table, id, data) => {
    const sets = Object.keys(data).map(key => `${key} = ?`).join(', ');
    const values = Object.values(data);
    values.push(id);
    con.execute(`UPDATE ${table} SET ${sets} WHERE ${table}_id = ?`, values, (error, result) => {
      if (error) return res.status(500).json({ error: error.message });
      res.json({ message: 'Updated', affectedRows: result.affectedRows });
    });
  }
};

module.exports = daoCommon;