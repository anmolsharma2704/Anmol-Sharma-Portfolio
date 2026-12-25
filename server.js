const express = require('express');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const path = require('path');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());


// Preview deployments should never compete with the production portfolio in search.
app.use((req, res, next) => {
  if (process.env.VERCEL_ENV === 'preview') res.setHeader('X-Robots-Tag', 'noindex');
  next();
});

// Consolidate the legacy index.html URL with the canonical homepage.
app.get('/index.html', (req, res) => res.redirect(301, '/'));

// Canonical case-study paths; avoid separate .html and trailing-slash copies.
app.get('/work/coachvantage.html', (req, res) => res.redirect(301, '/work/coachvantage'));
app.get('/work/news-day-rajasthan.html', (req, res) => res.redirect(301, '/work/news-day-rajasthan'));
app.get('/work/coachvantage', (req, res) => {
  if (req.path !== '/work/coachvantage') return res.redirect(301, '/work/coachvantage');
  res.sendFile(path.join(__dirname, 'public', 'work', 'coachvantage.html'));
});
app.get('/work/news-day-rajasthan', (req, res) => {
  if (req.path !== '/work/news-day-rajasthan') return res.redirect(301, '/work/news-day-rajasthan');
  res.sendFile(path.join(__dirname, 'public', 'work', 'news-day-rajasthan.html'));
});

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Serve the main HTML file
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Endpoint to handle form submission
app.post('/contact', (req, res) => {
  const { name, email, subject, message } = req.body;

  // Set up Nodemailer transporter
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.SMPT_MAIL, // Your email
      pass: process.env.SMPT_PASSWORD, // Your email password or app password
    },
  });

  const mailOptions = {
    from: email,
    to: 'anmolsharma1441@gmail.com', // Updated portfolio contact inbox
    subject: `Portfolio New contact form submission: ${subject}`,
    text: `You have received a new message from ${name} (${email}):\n\n${message}`,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.log(error);
      res.status(500).send('Something went wrong.');
    } else {
      console.log('Email sent: ' + email);
      res.redirect('/success');
    }
  });
});

app.get('/success', (req, res) => {
  res.setHeader('X-Robots-Tag', 'noindex');
  res.send('We will contact you soon');
});
app.get("/*",(req,res)=>{
  res.status(404).send("Go back to Home Page")
})

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
