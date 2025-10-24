// ------------------- IMPORT CƠ BẢN -------------------
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const { Server } = require('socket.io');

dotenv.config();

const app = express();
const server = http.createServer(app);

// ------------------- MIDDLEWARE -------------------
app.use(express.json());
app.use(cors({
  origin: process.env.CORS_ORIGINS ? process.env.CORS_ORIGINS.split(',') : '*',
  credentials: true
}));

// ------------------- MONGODB KẾT NỐI -------------------
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB connected'))
.catch((err) => console.error('❌ MongoDB connection error:', err));

// ------------------- ROUTES -------------------
app.get('/', (req, res) => {
  res.json({ message: '🌳 Family Tree API is running!' });
});

// Import route chính
app.use('/api/auth', require('./routes/auth'));
app.use('/api/families', require('./routes/families'));
app.use('/api/persons', require('./routes/persons'));
app.use('/api/relationships', require('./routes/relationships'));
app.use('/api/statistics', require('./routes/statistics')); // thêm route mới

// ------------------- SOCKET.IO -------------------
const io = new Server(server, {
  cors: { origin: '*', methods: ['GET', 'POST'] }
});

io.on('connection', (socket) => {
  console.log('🟢 Client connected:', socket.id);
  socket.on('disconnect', () => {
    console.log('🔴 Client disconnected:', socket.id);
  });
});

// ------------------- SERVER CHẠY -------------------
const PORT = process.env.PORT || 5001;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
