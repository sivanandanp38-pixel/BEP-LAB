// app.js
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files or HTML views
app.use(express.static(path.join(__dirname, 'views')));

// GET route to show the form
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'form.html'));
});

// POST route to handle form submission
app.post('/submit', (req, res) => {
  const { name, email, message } = req.body;
  
  // Handle form data (e.g., save to DB, send email, etc.)
  console.log(`Received: ${name}, ${email}, ${message}`);

  res.send(`
    <h2>Form Submitted Successfully!</h2>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Message:</strong> ${message}</p>
    <a href="/">Go back</a>
  `);
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
