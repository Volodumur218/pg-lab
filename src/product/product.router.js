const express = require('express');
const { eq } = require('drizzle-orm');

const db = require('../db');
const { products } = require('../db/schema');

const router = express.Router();

router.post('/products', async (req, res) => {
  const { body } = req;

  await db.insert(products).values(body);

  return res.sendStatus(201);
});

router.get('/products', async (req, res) => {
  const allProducts = await db.query.products.findMany();

  return res.json(allProducts);
});

router.get('/users/:id/products', async (req, res) => {
  const { id } = req.params;

  const userProducts = await db.query.products.findMany({
    where: eq(products.userId, +id),
  });

  return res.json(userProducts);
});

module.exports = router;