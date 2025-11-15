require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

// Connect to MongoDB
connectDB();

// Import routes
const authRoutes = require('./routes/auth');
const templateRoutes = require('./routes/templates');
const cardRoutes = require('./routes/cards');
const emailRoutes = require('./routes/email');
const premiumRoutes = require('./routes/premium');
const stickerRoutes = require('./routes/stickers');
const historyRoutes = require('./routes/history');
const paymentRoutes = require('./routes/payment');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/templates', templateRoutes);
app.use('/api/cards', cardRoutes);
app.use('/api/email', emailRoutes);
app.use('/api/premium', premiumRoutes);
app.use('/api/stickers', stickerRoutes);
app.use('/api/history', historyRoutes);
app.use('/api/payment', paymentRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: 'Đã xảy ra lỗi!',
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route không tồn tại' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
});