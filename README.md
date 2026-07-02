User CRUD with MySQL (mysql2) and Express

Quick setup:

1. Create a MySQL database or run the SQL in `db/init.sql`.
2. Set environment variables if you need custom DB config:

   - `DB_HOST` (default: localhost)
   - `DB_USER` (default: root)
   - `DB_PASSWORD` (default: empty)
   - `DB_NAME` (default: bus_booking)

3. Install dependencies and start:

```bash
npm install
npm start
```

API endpoints (mounted at `/`):

- `POST /users` - create user (body: name, email, password)
- `GET /users` - list users
- `GET /users/:id` - get user
- `PUT /users/:id` - update user
- `DELETE /users/:id` - delete user
