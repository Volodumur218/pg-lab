const express = require('express');
const db = require('../db');
const { users } = require('../db/schema');

const router = express.Router();

// POST — створення користувача
router.post('/users', async (req, res) => {
  const { body } = req;

  await db.insert(users).values(body);

  return res.sendStatus(201);
});

// GET — отримати всіх користувачів
router.get('/users', async (req, res) => {
  const allUsers = await db.query.users.findMany();

  return res.json(allUsers);
});

module.exports = router;