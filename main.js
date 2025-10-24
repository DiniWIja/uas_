const express = require('express');
const app = express();
const port = 3000; 
const bodyParser = require('body-parser');
const cors = require('cors');

// Data user simulasi
const users = {
    "user1@gmail.com": {
        "password": "password1",
        "name": "User Test 1",
        "mobile_phone": "088817264647",
        "gender": "M",
        "birthdate": "2000-01-01",
        "birthplace": "Tangerang",
        "address": "Graha Sudirman, Jl. Jenderal Sudirman No.1-3, Babakan, Tangerang",
        "photo": "https://images.ctfassets.net/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=1200&h=992&q=70&fm=webp"
    },
    "user2@gmail.com": {
        "password": "password2",
        "name": "User Test 2",
        "mobile_phone": "08881234567",
        "gender": "M",
        "birthdate": "2002-02-02",
        "birthplace": "Tangerang",
        "address": "Graha Sudirman, Jl. Jenderal Sudirman No.1-3, Babakan, Tangerang",
        "photo": "https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }
};

app.use(cors());
app.use(bodyParser.json());

// Login endpoint
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    if (!users[email]) {
        return res.status(401).json({ message: "Email tidak terdaftar" });
    }
    const userPassword = users[email].password;
    if (userPassword === password) {
        return res.status(200).json({ token: `${email}|simpletoken123` });
    } else {
        return res.status(401).json({ message: "Email atau password salah" });
    }
});

// Profile endpoint
app.get('/profile', (req, res) => {
    let token = req.headers['authorization'];
    if (!token) return res.status(401).json({ message: "Token tidak ditemukan" });
    token = token.replace("Bearer ", "");
    const email = token.split("|")[0];
    const user = users[email];
    if (!user) return res.status(401).json({ message: "Token tidak valid" });
    return res.status(200).json(user);
});

// Jalankan server
app.listen(port, () => console.log(`Server berjalan di http://localhost:${port}`));
