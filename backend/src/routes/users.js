const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Get Current User Profile
router.get('/:id', async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.params.id },
            include: {
                trades_posted: true,
                trades_accepted: true
            }
        });
        if (!user) return res.status(404).json({ error: 'User not found' });

        // Remove password hash
        const { password_hash, ...userData } = user;
        res.json(userData);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Update Wallet Address
router.post('/:id/wallet', async (req, res) => {
    const { walletAddress } = req.body;
    try {
        // Basic check if wallet is already used
        const existingShort = await prisma.user.findUnique({ where: { wallet_address: walletAddress } });
        if (existingShort && existingShort.id !== req.params.id) {
            return res.status(400).json({ error: 'Wallet address already in use' });
        }

        const user = await prisma.user.update({
            where: { id: req.params.id },
            data: { wallet_address: walletAddress }
        });
        res.json({ message: 'Wallet updated', user });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// Submit KYC (Mock)
router.post('/:id/kyc', async (req, res) => {
    try {
        const user = await prisma.user.update({
            where: { id: req.params.id },
            data: { kyc_status: 'APPROVED' } // Auto-approve for MVP
        });
        res.json({ message: 'KYC Approved', kyc_status: user.kyc_status });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
