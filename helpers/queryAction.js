const queryAction = (res, error, rows) => {
  if (error) {
    console.error(error);
    return res.status(500).json({ error: 'error with database' });
  }
  res.json(rows);
};

module.exports = { queryAction };