const path = require('path');
const express = require('express');
const { sendToSupport } = require('./support');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, '..', 'public'), { extensions: ['html'] }));

app.post('/contact', (req, res) => {
  console.log("Request Body:", req.body);
  const { website, form_start_time } = req.body;
  const now = Date.now();
  const limit = 3000;

  if (website) {
    console.log("Speed Stop")
    return res.status(200).json({ok: true});
  }

  if (!form_start_time || (now - form_start_time) < limit) {
    console.log("Quick Submisson")
    return res.status(200).json({ ok: true});
  }



  const name = (req.body.name || '').trim();
  const email = (req.body.email || '').trim();
  const message = (req.body.message || '').trim();

  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, error: 'Please fill in your name, email and message.' });
  }

  sendToSupport({ name, email, message });
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Calico Media site running at http://localhost:${PORT}`);
});
