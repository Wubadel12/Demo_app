const pool = require('../config/db');

async function addEmployee(req, res) {
  const { first_name, last_name, email, password } = req.body || {};

  if (!first_name || !last_name || !email || !password) {
    return res.status(400).json({
      status: 'error',
      message: 'first_name, last_name, email, and password are required',
    });
  }

  const insertQuery = `
    INSERT INTO users (first_name, last_name, email, password)
    VALUES ($1, $2, $3, $4)
    RETURNING id, first_name, last_name, email
  `;

  try {
    await pool.query(insertQuery, [first_name, last_name, email, password]);

    return res.status(201).json({
      status: 'success',
      message: 'Employee added successfully',
    });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({
        status: 'error',
        message: 'Email already exists',
      });
    }

    console.error('Error adding employee:', err);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to add employee',
    });
  }
}

module.exports = { addEmployee };
