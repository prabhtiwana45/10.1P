// server.js
require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { sendWelcomeEmail } = require('./mailer');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000' }));
app.use(bodyParser.json());

const SUB_FILE = path.join(__dirname, 'subscribers.json');

// ensure file exists
if (!fs.existsSync(SUB_FILE)) fs.writeFileSync(SUB_FILE, JSON.stringify([]));

app.post('/api/subscribe', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ error: 'Invalid email' });
    }

    // read existing
    const data = JSON.parse(fs.readFileSync(SUB_FILE));
    if (!data.includes(email)) {
      data.push(email);
      fs.writeFileSync(SUB_FILE, JSON.stringify(data, null, 2));
    }

    // send welcome email
    await sendWelcomeEmail(email);

    return res.json({ message: 'Subscribed and welcome email sent' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
