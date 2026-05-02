const express = require('express');
const bodyParser = require('body-parser');

const userRouter = require('./user/user.router');
const productRouter = require('./product/product.router');

const app = express();

app.use(bodyParser.json());

app.use(userRouter);
app.use(productRouter);

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
