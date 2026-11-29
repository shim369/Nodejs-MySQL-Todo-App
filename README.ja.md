# Node.js × MySQL Todo App

[English](README.md) | **日本語**

Express・EJS・MySQL で作った、サーバー側で画面を作る Todo アプリです。Todo の追加と一覧表示ができます。

| | 技術 |
|---|---|
| サーバー | Node.js / Express 4 / EJS |
| データベース | MySQL(mysql2) |
| スタイル | SCSS |

## ルート

| メソッド | パス | 内容 |
|---|---|---|
| GET | `/` | Todo の一覧と追加フォーム |
| POST | `/` | Todo を追加 |

## 起動方法

データベースとテーブルを作ります。

```sql
CREATE DATABASE todo_app;
USE todo_app;
CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  content VARCHAR(255) NOT NULL
);
```

MySQL のパスワードは環境変数で渡します。`DB_HOST`・`DB_USER`・`DB_NAME` は省略すると `localhost`・`root`・`todo_app` になります。

```bash
npm install
DB_PASSWORD=<MySQLのパスワード> npm start   # http://localhost:3000
```
