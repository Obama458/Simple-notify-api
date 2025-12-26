const express = require('express');
const app = express();

app.use(express.json());

let messages = [
  // Initial dummy message if you want
];

// Send message endpoint
app.post('/api/send', (req, res) => {
  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ status: 'error', message: 'No message provided' });
  }
  messages.push(message);
  res.json({ status: 'sent', message });
});

// Get latest message endpoint
app.get('/api/get', (req, res) => {
  if (messages.length === 0) {
    return res.json({ status: 'empty', message: null });
  }
  res.json({ status: 'success', message: messages[messages.length - 1] });
});

module.exports = app;