const con = require('../../config/dbconfig');
const { queryAction } = require('../../helpers/queryAction');

const daoCommon = {
  findAll: (res, table) => {
    con.execute(`SELECT * FROM ${table}`, (error, rows) => {
      queryAction(res, error, rows);
    });
  },

  findById: (res, table, id) => {
    con.execute(`SELECT * FROM ${table} WHERE ${table}_id = ?`, [id], (error, rows) => {
      queryAction(res, error, rows);
    });
  },

  countAll: (res, table) => {
    con.execute(`SELECT COUNT(*) AS total_count FROM ${table}`, (error, rows) => {
      queryAction(res, error, rows);
    });
  },

  search: (res, table, field, value) => {
    con.execute(`SELECT * FROM ${table} WHERE ${field} LIKE ?`, [`%${value}%`], (error, rows) => {
      queryAction(res, error, rows);
    });
  },

  sort: (res, table, field) => {
    con.execute(`SELECT * FROM ${table} ORDER BY ${field}`, (error, rows) => {
      queryAction(res, error, rows);
    });
  },

  create: (res, table, data) => {
    const fields = Object.keys(data).join(', ');
    const placeholders = Object.keys(data).fill('?').join(', ');
    const values = Object.values(data);
    con.execute(`INSERT INTO ${table} (${fields}) VALUES (${placeholders})`, values, (error, result) => {
      if (error) return res.status(500).json({ error: error.message });
      res.json({ message: 'Created', id: result.insertId });
    });
  },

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