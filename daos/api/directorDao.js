const con = require('../../config/dbconfig');
const { queryAction } = require('../../helpers/queryAction');
const daoCommon = require('../common/daoCommon');

const directorDao = {
  ...daoCommon,

  // Returns movies/programs a specific director worked on using director_to_program table
  moviesByDirector: (res, id) => {
    con.execute(
      `SELECT p.* FROM program p
       JOIN director_to_program dp ON p.program_id = dp.program_id
       WHERE dp.director_id = ?`,
      [id],
      (err, rows) => queryAction(res, err, rows)
    );
  },

  // Finds director by name
  findByName: (res, name) => {
    con.execute(
      `SELECT * FROM director WHERE name LIKE ?`,
      [`%${name}%`],
      (err, rows) => queryAction(res, err, rows)
    );
  }
};

module.exports = directorDao;