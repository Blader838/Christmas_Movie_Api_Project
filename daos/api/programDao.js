const con = require('../../config/dbconfig');

// Shows all movies with all details from data
const programDao = {
  getAllWithDetails: (callback) => {
    con.execute(`
      SELECT 
        p.*,
        pr.name AS producer_name,
        GROUP_CONCAT(DISTINCT d.name) AS directors,
        GROUP_CONCAT(DISTINCT CONCAT(a.first_name,' ',a.last_name)) AS actors,
        GROUP_CONCAT(DISTINCT sp.name) AS platforms
      FROM program p
      JOIN producer pr ON p.producer_id = pr.producer_id
      LEFT JOIN director_to_program dp ON p.program_id = dp.program_id
      LEFT JOIN director d ON dp.director_id = d.director_id
      LEFT JOIN actor_to_program ap ON p.program_id = ap.program_id
      LEFT JOIN actor a ON ap.actor_id = a.actor_id
      LEFT JOIN program_to_streaming ps ON p.program_id = ps.program_id
      LEFT JOIN streaming_platform sp ON ps.platform_id = sp.platform_id
      GROUP BY p.program_id
      ORDER BY p.title
    `, (err, rows) => callback(err, rows));
  },

  // Similar to above but for singular movie
  getByIdWithDetails: (id, callback) => {
    con.execute(`
      SELECT 
        p.*,
        pr.name AS producer_name,
        GROUP_CONCAT(DISTINCT d.name) AS directors,
        GROUP_CONCAT(DISTINCT CONCAT(a.first_name,' ',a.last_name)) AS actors,
        GROUP_CONCAT(DISTINCT sp.name) AS platforms
      FROM program p
      JOIN producer pr ON p.producer_id = pr.producer_id
      LEFT JOIN director_to_program dp ON p.program_id = dp.program_id
      LEFT JOIN director d ON dp.director_id = d.director_id
      LEFT JOIN actor_to_program ap ON p.program_id = ap.program_id
      LEFT JOIN actor a ON ap.actor_id = a.actor_id
      LEFT JOIN program_to_streaming ps ON p.program_id = ps.program_id
      LEFT JOIN streaming_platform sp ON ps.platform_id = sp.platform_id
      WHERE p.program_id = ?
      GROUP BY p.program_id
    `, [id], (err, rows) => callback(err, rows));
  },

  // shows movies made by specific producer
  findByProducer: (id, callback) => {
    con.execute(
      `SELECT p.* FROM program p WHERE p.producer_id = ? ORDER BY p.title`,
      [id],
      (err, rows) => callback(err, rows)
    );
  }
};

module.exports = programDao;