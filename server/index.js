require('dotenv').config();
const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Lexora backend is live!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});