const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../db');
const { generarToken } = require('../utils/jwt');
const router = express.Router();

router.post('/register', async (req, res) => {
  const { nombre, email, password } = req.body;
  const hash = await bcrypt.hash(password, 10);

  await db.query(
    'INSERT INTO usuarios (nombre,email,password) VALUES (?,?,?)',
    [nombre, email, hash]
  );

  res.status(201).json({ mensaje: 'Usuario creado' });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const [[user]] = await db.query(
    'SELECT * FROM usuarios WHERE email=?', [email]
  );

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ error: 'Credenciales inválidas' });
  }

  res.json({ token: generarToken(user) });
});

module.exports = router;
