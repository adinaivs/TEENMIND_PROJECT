const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Добро пожаловать в TeenMind 👋' });
});

app.listen(5000, () => {
  console.log('Backend работает на http://localhost:5000');
});
