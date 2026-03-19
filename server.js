const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const mongoose = require('mongoose');
const rateLimit = require('express-rate-limit');
const morgan = require('morgan');
require('dotenv').config();

const app = express();

// ✅ Middleware
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// ✅ Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests, please try again later.'
});
app.use('/api', limiter);

// ✅ Routes
app.use('/api/auth',         require('./routes/authRoutes'));
app.use('/api/appointments', require('./routes/appointmentRoutes'));
app.use('/api/patients',     require('./routes/patientRoutes'));
app.use('/api/treatments',   require('./routes/treatmentRoutes'));
app.use('/api/blog',         require('./routes/blogRoutes'));
app.use('/api/gallery',      require('./routes/galleryRoutes'));
app.use('/api/reviews',      require('./routes/reviewRoutes'));
app.use('/api/contact',      require('./routes/contactRoutes'));
app.use('/api/chat',         require('./routes/chatRoutes'));

// ✅ Health check
app.get('/', (req, res) => {
  res.json({ message: '🦷 MaxFace Dental API is running!' });
});

// ✅ Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!', error: err.message });
});

// ✅ Connect to MongoDB and start server
// Start server regardless of MongoDB connection
app.listen(process.env.PORT || 5000, () => {
  console.log(`🚀 Server running on port ${process.env.PORT || 5000}`);
});

// Try MongoDB connection separately
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch(err => console.log('⚠️ MongoDB not connected - running without DB'));


import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: message }],
    });

    res.json({
      reply: completion.choices[0].message.content
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ reply: "AI error" });
  }
});