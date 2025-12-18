const con = require('../../config/dbconfig');
const { queryAction } = require('../../helpers/queryAction');
const daoCommon = require('../common/daoCommon');

const streamingPlatformDao = {
  ...daoCommon,

  // Returns movies on a specific streaming platform
  moviesOnPlatform: (res, id) => {
    con.execute(
      `SELECT p.* FROM program p
       JOIN program_to_streaming ps ON p.program_id = ps.program_id
       WHERE ps.platform_id = ?`,
      [id],
      (err, rows) => queryAction(res, err, rows)
    );
  },

  // searches streaming platforms for specific name
  findByName: (res, name) => {
    con.execute(
      `SELECT * FROM streaming_platform WHERE name LIKE ?`,
      [`%${name}%`],
      (err, rows) => queryAction(res, err, rows)
    );
  }
};

module.exports = streamingPlatformDao;