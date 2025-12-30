require('dotenv').config();
const express = require('express');
const app = express();

app.use(express.json());
app.use('/uploads', express.static('uploads'));

app.use('/auth', require('./routes/auth.routes'));
app.use('/usuarios', require('./routes/usuarios.routes'));
app.use('/productos', require('./routes/productos.routes'));
app.use('/pedidos', require('./routes/pedidos.routes'));

app.listen(process.env.PORT, () =>
  console.log(`🚀 API en http://localhost:${process.env.PORT}`)
);
