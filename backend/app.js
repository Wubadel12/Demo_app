require('dotenv').config();

const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();


// Parse incoming JSON request bodies
app.use(express.json());
const configuredFrontendOrigins = (process.env.FRONTEND_URL || '')
  .split(',')
  .map((origin) => origin.trim().replace(/\/$/, ''))
  .filter(Boolean);
const allowedOrigins = [
  ...new Set([
    ...configuredFrontendOrigins,
    'https://frontend-wmybyl.vercel.app',
    'http://localhost:5173',
  ]),
];
app.use(cors({ origin: allowedOrigins }));

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle PostgreSQL client:', err);
});

async function verifyDbConnection() {
  try {
    const result = await pool.query('SELECT NOW()');
    console.log('Connected to PostgreSQL at:', result.rows[0].now);
  } catch (err) {
    console.error('Failed to connect to PostgreSQL:', err.message);
  }
}

app.get('/', (req, res) => {
  res.send('Hello World');
});

// POST request handler to add a new employee to the database
app.post('/add-employee', async (req, res) => {
  const { first_name, last_name, email, password } = req.body;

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
    // PostgreSQL unique violation error code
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
});

// POST request handler to log in an employee
app.post('/login', async (req, res) => {
  const { email, password } = req.body;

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

    // Omit password when returning employee data
    const { password: _, ...employeeData } = user;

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
});

const port = process.env.PORT || 4000;
app.listen(port, '0.0.0.0', async () => {
  console.log(`Server is running on port ${port}`);
  await verifyDbConnection();
});
