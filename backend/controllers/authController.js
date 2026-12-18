const pool = require('../config/db');

async function login(req, res) {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res.status(400).json({
      status: 'error',
      message: 'Email and password are required',
    });
  }

  const selectQuery = `
    SELECT id, first_name, last_name, email, password
    FROM users
    WHERE email = $1
  `;

  try {
    const result = await pool.query(selectQuery, [email]);
    const user = result.rows[0];

    if (!user || user.password !== password) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid email or password',
      });
    }

    const { password: _storedPassword, ...employeeData } = user;

    return res.status(200).json({
      status: 'success',
      message: 'Employee logged in successfully',
      employee: employeeData,
    });
  } catch (err) {
    console.error('Error during login:', err);
    return res.status(500).json({
      status: 'error',
      message: 'Login failed',
    });
  }
}

module.exports = { login };
