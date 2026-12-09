const express = require('express');
const connectDB = require('./config/db');
const helmet = require('helmet');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const errorHandler = require('./middleware/errorMiddleware');
const http = require('http');
const { Server } = require('socket.io');

require('dotenv').config();

const app = express();

// Connect MongoDB
connectDB();

// Create HTTP server
const server = http.createServer(app);

// CORS allowed origins
const defaultOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:5174',
  'https://seceinternship.vercel.app',
];

const envOrigins = process.env.FRONTEND_ORIGINS
  ? process.env.FRONTEND_ORIGINS
      .split(',')
      .map((origin) => origin.trim())
      .filter(Boolean)
  : [];

const frontendOrigins = [...new Set([...defaultOrigins, ...envOrigins])];

console.log('Allowed frontend origins:', frontendOrigins);

// Socket.IO
const io = new Server(server, {
  cors: {
    origin: frontendOrigins,
    credentials: true,
  },
});

// CORS configuration
app.use(
  cors({
    origin: frontendOrigins,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Security middleware
app.use(helmet());

// Body parser
app.use(express.json());

// Cookie parser
app.use(cookieParser());

// Routes
app.use('/auth', require('./routes/authRoutes'));
app.use('/tasks', require('./routes/taskRoutes'));
app.use('/api', require('./routes/uploadRoutes'));
app.use('/ai', require('./routes/aiRoutes'));

// API test route
app.get('/api', (req, res) => {
  res.send('Get api working');
});

// Initialize Socket.IO chat
require('./sockets/chatSocket')(io);

// Error handler must be last
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;