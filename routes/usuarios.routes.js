const express = require('express');
const db = require('../db');
const auth = require('../middlewares/auth');
const router = express.Router();

router.get('/', auth, async (_, res) => {
  const [usuarios] = await db.query('SELECT id,nombre,email FROM usuarios');
  res.json({ usuarios });
});

module.exports = router;
