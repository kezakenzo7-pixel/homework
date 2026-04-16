# MySQL CRUD API

REST API for managing users with Node.js, Express, and MySQL.

## Features

- Create, read, update, and delete users
- Service layer separation
- Environment-based configuration
- Validation for email and age
- Duplicate email protection
- Pagination and search on `GET /api/users`

## Project Structure

```text
src/
├── config/
├── controllers/
├── services/
├── routes/
├── db/
├── middleware/
├── app.js
└── server.js
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file from `.env.example`.

3. Create the database and table:

```sql
SOURCE database.sql;
```

4. Start the server:

```bash
npm run dev
```

## Environment Variables

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=crud_db
```

## API Endpoints

- `POST /api/users`
- `GET /api/users`
- `GET /api/users/:id`
- `PUT /api/users/:id`
- `DELETE /api/users/:id`

### Query Params

- `GET /api/users?page=1&limit=10`
- `GET /api/users?search=john`

## Sample Request Body

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 25
}
```
