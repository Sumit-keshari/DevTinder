const express = require('express');
const app = express();

const { adminauth } = require('./middlewares/auth');

app.get('/admin/login', adminauth);

app.use('/admin', (req, res, next) => {
  console.log('This is the first middleware for /user');
  res.send('User endpoint');
  // next();
}
);

app.use('/user', (req, res) => {
  console.log('This is the second middleware for /user');
  res.send('User endpoint1');
});

app.listen(3000, () => {
  console.log('Example app listening on port 3000!');
});

