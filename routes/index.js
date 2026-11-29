const express = require('express');
const router = express.Router();
const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'todo_app'
});


/* GET home page. */
router.get('/', function(req, res, next) {
  connection.execute(
    `select * from tasks;`,
    (error, results) => {
      console.log(error);
      res.render('index', {
        title: 'Node Todo App',
        todos: results,
      });
    }
  );
});

router.post('/', function(req, res, next) {
  connection.connect((err) => {
    if (err) {
      console.log('error connecting: ' + err.stack);
      return
    }
    console.log('success');
  });
  const todo = req.body.add;
  connection.execute(
    'INSERT INTO tasks (user_id, content) VALUES (1, ?)',
    [todo],
    (error, results) => {
      console.log(error);
      res.redirect('/');
    }
  );
});

module.exports = router;
