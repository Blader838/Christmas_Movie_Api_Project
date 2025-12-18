// Helper that makes it easier to send data back and forth using express to grab res, errors, and rows from a specific query
// Helps with json responses and errors for all of the dao files

const queryAction = (res, error, rows) => {
  if (error) {
    console.error(error);
    return res.status(500).json({ error: 'error with database' });
  }
  res.json(rows);
};

module.exports = { queryAction };