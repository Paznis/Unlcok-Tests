const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.post('/api/answer', (req, res) => {
  const userQuestion = (req.body.question || '').trim();
  if (!userQuestion.length) {
    return res.status(400).json({ error: 'Your question is empty.' });
  }



  const answersFilePath = path.join(__dirname, 'ats.txt');

  fs.readFile(answersFilePath, 'utf-8', (err, data) => {
    if (err) {
      console.error('Error reading answers file:', err);
      return res.status(500).json({ error: 'Server error' });
    }

    const answers = data
      .split('\n')
      .map(a => a.trim())
      .filter(a => a.length > 0);

    const randomAnswer = answers[Math.floor(Math.random() * answers.length)];

    res.json({ answer: randomAnswer });
  });
});

app.listen(PORT, () => {
  console.info(`Ready on port ${PORT}`);
});