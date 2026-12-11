const express = require('express');
const path = require('path');
const db = require('./db');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/register', (req, res) => {
    const u = req.body;
    try {
        db.prepare('INSERT INTO users VALUES (?,?,?,?,?,?,?,?,?)').run(
            u.username, u.password, u.firstName, u.lastName, u.dob,
            u.phone, u.address1, u.address2, u.postalCode
        );
        res.send('Registered successfully');
    } catch {
        res.send('Username already taken');
    }
});

app.post('/login', (req, res) => {
    const user = db.prepare('SELECT * FROM users WHERE username = ? AND password = ?')
        .get(req.body.username ?? '', req.body.password ?? '');
    if (!user) return res.status(401).send('Wrong username or password');

    const { password, ...details } = user;
    res.json(details);
});

app.listen(5000, () => console.log('Running from ' + __dirname + ' on http://localhost:5000'));