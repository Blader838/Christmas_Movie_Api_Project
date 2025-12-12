const con = require('../../config/dbconfig');
const { queryAction } = require('../../helpers/queryAction');
const daoCommon = require('../common/daoCommon');

const actorDao = {
  ...daoCommon,

  findByProgram: (res, programId) => {
    con.execute(
      `SELECT a.* FROM actor a
       JOIN actor_to_program ap ON a.actor_id = ap.actor_id
       WHERE ap.program_id = ?`,
      [programId],
      (err, rows) => queryAction(res, err, rows)
    );
  },

  findByLastName: (res, name) => {
    con.execute(
      `SELECT * FROM actor WHERE last_name LIKE ?`,
      [`%${name}%`],
      (err, rows) => queryAction(res, err, rows)
    );
  },

  create: (req, res) => {
    const { first_name, last_name } = req.body;
    if (!first_name || !last_name) {
      return res.status(400).json({ error: 'First and last name required' });
    }
    con.execute(
      'INSERT INTO actor (first_name, last_name) VALUES (?, ?)',
      [first_name, last_name],
      (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Actor added!', id: result.insertId });
      }
    );
  }
};

module.exports = actorDao;