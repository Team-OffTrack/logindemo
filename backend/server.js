const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// 数据库连接配置
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', // 替换为你的用户名
    password: 'password', // 替换为你的密码
    database: 'auth_demo'
});

db.connect(err => {
    if (err) throw err;
    console.log('MySQL Connected...');
});

// 注册接口
app.post('/register', (req, res) => {
    const { username, password } = req.body;
    const sql = 'INSERT INTO users (username, password) VALUES (?, ?)';
    db.query(sql, [username, password], (err, result) => {
        if (err) return res.status(400).send({ message: '用户已存在' });
        res.send({ message: '注册成功' });
    });
});

// 登录接口
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const sql = 'SELECT * FROM users WHERE username = ? AND password = ?';
    db.query(sql, [username, password], (err, results) => {
        if (results.length > 0) {
            res.send({ message: '登录成功', success: true });
        } else {
            res.status(401).send({ message: '账号或密码错误', success: false });
        }
    });
});

app.listen(3000, () => console.log('Server running on port 3000'));