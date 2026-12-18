require('dotenv').config();

const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const employeeRoutes = require('./routes/employeeRoutes');

const app = express();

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
app.use(express.json());

app.get('/', (_req, res) => {
  res.send('Hello World');
});

app.use('/login', authRoutes);
app.use('/add-employee', employeeRoutes);

module.exports = app;

// Keep `node app.js` working for existing deployment start commands.
if (require.main === module) {
  require('./server');
}
