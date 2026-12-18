# Backend

## Structure

- `server.js` starts the HTTP server and checks the database connection.
- `app.js` configures Express, CORS, middleware, and route mounting.
- `config/db.js` creates the PostgreSQL connection pool.
- `routes/` maps URL paths to controller functions.
- `controllers/` contains the request handling and database queries.

## Routes

- `GET /` — basic service health response.
- `POST /login` — authenticate an employee.
- `POST /add-employee` — create an employee.

## Configuration

`DATABASE_URL` is preferred for Render and other hosted databases. If it is not
set, the database pool uses `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_NAME`, and
optional `DB_PORT` (defaults to `5432`). Set `FRONTEND_URL` to the frontend
origin; multiple origins can be comma-separated. The Vercel production origin
and local Vite origin are also allowed in `app.js`.

Start the backend with `npm start`. The server listens on Render's `PORT` when
provided, or port `4000` locally.
