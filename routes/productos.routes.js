const express = require('express');
const db = require('../db');
const auth = require('../middlewares/auth');
const upload = require('../middlewares/upload');
const router = express.Router();

router.get('/', async (_, res) => {
  const [productos] = await db.query('SELECT * FROM productos');
  res.json({ productos });
});

router.post('/', auth, async (req, res) => {
  const { nombre, precio } = req.body;
  const [r] = await db.query(
    'INSERT INTO productos (nombre,precio) VALUES (?,?)',
    [nombre, precio]
  );
  res.status(201).json({ id: r.insertId });
});

router.post('/:id/imagen', auth, upload.single('imagen'), async (req, res) => {
  await db.query(
    'UPDATE productos SET imagen=? WHERE id=?',
    [req.file.filename, req.params.id]
  );
  res.json({ mensaje: 'Imagen subida' });
});

module.exports = router;
