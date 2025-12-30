const axios = require('axios');
const API = 'http://localhost:3000';

(async () => {
  const reg = await axios.post(`${API}/auth/register`, {
    nombre: 'Test',
    email: `test${Date.now()}@mail.com`,
    password: '1234'
  });

  const login = await axios.post(`${API}/auth/login`, {
    email: reg.data.email,
    password: '1234'
  });

  console.log('TOKEN:', login.data.token);
})();
