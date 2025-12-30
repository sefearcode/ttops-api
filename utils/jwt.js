const jwt = require('jsonwebtoken');

exports.generarToken = (usuario) =>
  jwt.sign(
    { id: usuario.id, email: usuario.email },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );
