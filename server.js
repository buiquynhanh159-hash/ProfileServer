const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch'); // Note: node-fetch is needed for Node.js

const app = express();
const port = 3000;

const token = process.env.TELEGRAM_TOKEN || '8707743903:AAHbznw-0taVrgRUtbk8cwCnqR6GIRT8ycI';
const chatId = process.env.TELEGRAM_CHAT_ID || '6583855363';

app.use(cors());
app.use(express.json());
app.use(express.static('.')); // Serve static files like HTML, CSS, images

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

app.post('/send-message', async (req, res) => {
  const { name, message } = req.body;
  const text = `Từ ${name}: ${message}`;
  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text })
    });
    const data = await response.json();
    if (response.ok) {
      console.log('Message sent successfully:', data);
      res.json({ success: true });
    } else {
      console.log('Failed to send:', data);
      res.status(500).json({ success: false, error: data });
    }
  } catch (error) {
    console.log('Error:', error.message);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Server running at http://localhost:${port} and http://192.168.1.52:${port}`);
});