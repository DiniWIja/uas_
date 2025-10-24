const express = require('express');
const app = express();
const port = 3000;
const bodyParser = require('body-parser');
const cors = require('cors');
const crypto = require('crypto');

const users = {
  "user1@gmail.com": "password1",
  "user2@gmail.com": "password2"
};

app.use(cors());
app.use(bodyParser.json());

app.post('/login', (req, res) => {
  const { email, password } = req.body;
  const userPassword = users[email];

  if (userPassword === password) {
    return res.status(200).json({ token: generateSecureRandomString(100) });
  }

  res.status(401).json({ message: "email atau password anda salah" });
});

function generateSecureRandomString(length) {
  return crypto.randomBytes(Math.ceil(length / 2)).toString('hex').slice(0, length);
}

app.listen(port, () => {
  console.log(`Express app listening at http://localhost:${port}`);
});
