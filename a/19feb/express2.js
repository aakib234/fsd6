const express = require('express');
const app = express();

const port = 8080;

app.get('/', (req, res) => {
  res.send('Get request to the homepage');
});
app.post('/', (req, res) => {
  res.send('Post request to the homepage');
});
app.get('/about', (req, res) => {
  res.send('Get request to the about page');
});
app.all('*', (req, res) => {
  res.status(404).send('Page not found');
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});