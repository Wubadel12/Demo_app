const app = require('./app');
const pool = require('./config/db');

const port = process.env.PORT || 4000;

const server = app.listen(port, '0.0.0.0', () => {
  console.log(`Server is running on port ${port}`);

  pool.query('SELECT NOW()')
    .then((result) => {
      console.log('Connected to PostgreSQL at:', result.rows[0].now);
    })
    .catch((err) => {
      console.error('Failed to connect to PostgreSQL:', err.message);
    });
});

function shutDown() {
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
}

process.on('SIGTERM', shutDown);
process.on('SIGINT', shutDown);
