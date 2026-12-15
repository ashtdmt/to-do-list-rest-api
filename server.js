const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/tasks', taskRoutes);

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Collaborative To-Do List REST API is running smoothly.',
    documentation: '/api/tasks',
  });
});

app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    error: `Cannot find route ${req.originalUrl} on this server.`,
  });
});

// Global Error-Handling Middleware (4 parameters)
app.use((err, req, res, next) => {
  console.error('[Global Error Intercepted]:', err.stack || err.message);

  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode).json({
    success: false,
    error: err.message || 'Internal Server Error. Please contact administrator.',
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`[Server Running] Environment: ${process.env.NODE_ENV || 'development'} | Port: ${PORT}`);
});
