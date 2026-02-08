const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Create Trade
router.post('/', async (req, res) => {
    const { type, crypto_type, amount, price, payment_methods, poster_id } = req.body;
    try {
        const trade = await prisma.trade.create({
            data: {
                type,
                crypto_type,
                amount,
                price,
                payment_methods: JSON.stringify(payment_methods),
                poster_id,
                status: 'PENDING'
            }
        });
        res.status(201).json(trade);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// List Trades (optionally filter by type/crypto)
router.get('/', async (req, res) => {
    const { type, crypto } = req.query;
    const where = {};
    if (type) where.type = type;
    if (crypto) where.crypto_type = crypto;
    where.status = 'PENDING'; // Only show running trades

    try {
        const trades = await prisma.trade.findMany({
            where,
            include: { poster: { select: { username: true, id: true, kyc_status: true } } }
        });
        res.json(trades);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Get Trade Detail
router.get('/:id', async (req, res) => {
    try {
        const trade = await prisma.trade.findUnique({
            where: { id: req.params.id },
            include: { poster: true, counterparty: true }
        });
        if (!trade) return res.status(404).json({ error: 'Trade not found' });
        res.json(trade);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Accept Trade
router.post('/:id/accept', async (req, res) => {
    const { userId } = req.body;
    try {
        const trade = await prisma.trade.findUnique({ where: { id: req.params.id } });
        if (!trade || trade.status !== 'PENDING') return res.status(400).json({ error: 'Trade not available' });

        const updatedTrade = await prisma.trade.update({
            where: { id: req.params.id },
            data: {
                counterparty_id: userId,
                status: 'ACCEPTED'
            }
        });
        res.json(updatedTrade);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Update Status (Mark Delivered/Completed/Dispute)
router.post('/:id/status', async (req, res) => {
    const { status, escrowId } = req.body;
    // status: DELIVERED, COMPLETED, DISPUTE
    try {
        const data = { status };
        if (escrowId) data.escrow_id = escrowId;

        const updatedTrade = await prisma.trade.update({
            where: { id: req.params.id },
            data
        });
        res.json(updatedTrade);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
