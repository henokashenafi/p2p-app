'use client';

import Link from 'next/link';
import { TradeCard } from '../../components/TradeCard';

// Mock Data
const MOCK_TRADES = [
    { id: '1', type: 'SELL' as const, crypto: 'ETH', amount: '1.5', price: '3000', paymentMethod: 'Bank Transfer', seller: 'Alice' },
    { id: '2', type: 'BUY' as const, crypto: 'BTC', amount: '0.1', price: '45000', paymentMethod: 'PayPal', seller: 'Bob' },
    { id: '3', type: 'SELL' as const, crypto: 'USDT', amount: '500', price: '1.01', paymentMethod: 'Wise', seller: 'Charlie' },
];

export default function TradesPage() {
    return (
        <div className="min-h-screen bg-brand-base p-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-white">Active Trades</h1>
                    <Link
                        href="/trades/create"
                        className="bg-brand-action text-brand-base font-bold px-4 py-2 rounded hover:opacity-90 transition-opacity"
                    >
                        Post a Trade
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {MOCK_TRADES.map((trade) => (
                        <TradeCard key={trade.id} trade={trade} />
                    ))}
                </div>
            </div>
        </div>
    );
}
