const express = require('express');
const bodyParser = require('body-parser');

const userRouter = require('./user/user.router');

const app = express();

app.use(bodyParser.json());
app.use(userRouter);

app.listen(3000, () => {
  console.log('Server running on port 3000');
});