const con = require('../../config/dbconfig');
const { queryAction } = require('../../helpers/queryAction');
const daoCommon = require('../common/daoCommon');

const producerDao = {
  ...daoCommon,

  // Returns movies a specific producer produced
  moviesByProducer: (res, id) => {
    con.execute(
      `SELECT * FROM program WHERE producer_id = ? ORDER BY title`,
      [id],
      (err, rows) => queryAction(res, err, rows)
    );
  },

  // searches for producers by name
  findByName: (res, name) => {
    con.execute(
      `SELECT * FROM producer WHERE name LIKE ?`,
      [`%${name}%`],
      (err, rows) => queryAction(res, err, rows)
    );
  }
};

module.exports = producerDao;