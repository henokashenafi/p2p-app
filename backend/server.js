const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
const http = require('http');
const { Server } = require('socket.io');

require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*", // Allow all origins for MVP
        methods: ["GET", "POST"]
    }
});

const prisma = new PrismaClient();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const authRoutes = require('./src/routes/auth');
const userRoutes = require('./src/routes/users');
const tradeRoutes = require('./src/routes/trades');
const chatRoutes = require('./src/routes/chat');

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/trades', tradeRoutes);
app.use('/api/chat', chatRoutes);

// Basic health check
app.get('/', (req, res) => {
    res.send('Kryptex Backend is running');
});

// Socket.io connection
io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    socket.on('join_trade', (tradeId) => {
        socket.join(tradeId);
        console.log(`User ${socket.id} joined trade ${tradeId}`);
    });

    socket.on('send_message', (data) => {
        // data: { tradeId, senderId, content, fileUrl }
        io.to(data.tradeId).emit('receive_message', data);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

// Start server
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// Graceful shutdown
process.on('SIGTERM', async () => {
    await prisma.$disconnect();
    server.close(() => {
        console.log('Server closed');
    });
});
