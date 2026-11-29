# Node.js × MySQL Todo App

**English** | [日本語](README.ja.md)

A server-rendered Todo app built with Express, EJS and MySQL. You can add todos and see the list.

| | Stack |
|---|---|
| Server | Node.js / Express 4 / EJS |
| Database | MySQL (mysql2) |
| Styles | SCSS |

## Routes

| Method | Path | Description |
|---|---|---|
| GET | `/` | Todo list and the add form |
| POST | `/` | Add a todo |

## Getting started

Create the database and table. The connection settings (`root` / `root` on `localhost`) are in `routes/index.js`.

```sql
CREATE DATABASE todo_app;
USE todo_app;
CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  content VARCHAR(255) NOT NULL
);
```

```bash
npm install
npm start   # http://localhost:3000
```
