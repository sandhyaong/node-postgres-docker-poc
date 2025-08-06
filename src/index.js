const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const db = require('./db');

app.use(express.json());

app.get('/', async (req, res) => {
  const result = await db.query('SELECT NOW()');
  res.send(`Hello! Current time is: ${result.rows[0].now}`);
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
