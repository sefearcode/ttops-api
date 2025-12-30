const express = require('express');
const db = require('../db');
const auth = require('../middlewares/auth');
const router = express.Router();

router.post('/', auth, async (req, res) => {
  const [r] = await db.query(
    'INSERT INTO pedidos (usuario_id) VALUES (?)',
    [req.usuario.id]
  );
  res.status(201).json({ pedidoId: r.insertId });
});

module.exports = router;
