const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Get Messages for Trade
router.get('/:tradeId', async (req, res) => {
    try {
        const messages = await prisma.message.findMany({
            where: { trade_id: req.params.tradeId },
            orderBy: { created_at: 'asc' },
            include: { sender: { select: { username: true } } }
        });
        res.json(messages);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Post Message
router.post('/', async (req, res) => {
    const { tradeId, senderId, content, fileUrl } = req.body;
    try {
        const message = await prisma.message.create({
            data: {
                trade_id: tradeId,
                sender_id: senderId,
                content,
                file_url: fileUrl
            },
            include: { sender: { select: { username: true } } }
        });
        res.status(201).json(message);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
