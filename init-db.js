const fs = require('fs');
const mysql = require('mysql2/promise');

(async () => {
  const sql = fs.readFileSync('init-database.sql', 'utf8');

  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    multipleStatements: true
  });

  await connection.query(sql);
  console.log('✅ Base de datos creada');
  await connection.end();
})();
