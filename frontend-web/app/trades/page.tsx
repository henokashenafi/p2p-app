'use client';

import Link from 'next/link';
import { TradeCard } from '../../components/TradeCard';
import { Button } from '@/components/ui/Button';
import { Search, Filter, Plus } from 'lucide-react';

// Mock Data with additional fields
const MOCK_TRADES = [
    {
        id: '1',
        type: 'SELL' as const,
        crypto: 'ETH',
        amount: '1.5',
        price: '3000',
        paymentMethod: 'Bank Transfer',
        seller: 'Alice',
        sellerRating: 4.8,
        sellerTrades: 156,
        status: 'Pending' as const,
        isVerified: false
    },
    {
        id: '2',
        type: 'BUY' as const,
        crypto: 'BTC',
        amount: '0.1',
        price: '45000',
        paymentMethod: 'PayPal',
        seller: 'Bob',
        sellerRating: 4.9,
        sellerTrades: 342,
        status: 'Pending' as const,
        isVerified: false
    },
    {
        id: '3',
        type: 'SELL' as const,
        crypto: 'USDT',
        amount: '500',
        price: '1.01',
        paymentMethod: 'Wise',
        seller: 'Charlie',
        sellerRating: 4.7,
        sellerTrades: 89,
        status: 'Pending' as const,
        isVerified: false
    },
];

export default function TradesPage() {
    return (
        <div className="min-h-screen bg-black p-4 md:p-8 pb-28">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white">Active Trades</h1>
                        <p className="text-white/60 mt-1">Browse and accept trade offers</p>
                    </div>
                    <Link href="/trades/create">
                        <Button variant="primary" className="flex items-center gap-2">
                            <Plus className="w-4 h-4" />
                            Post a Trade
                        </Button>
                    </Link>
                </div>

                {/* Search and Filter */}
                <div className="flex gap-3 mb-6">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                        <input
                            type="text"
                            placeholder="Search by crypto, seller, or payment method..."
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/20 bg-black text-white placeholder:text-white/50 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all"
                        />
                    </div>
                    <button className="px-4 py-2.5 rounded-xl border border-white/20 hover:border-[#D4AF37] hover:bg-white/5 transition-all flex items-center gap-2">
                        <Filter className="w-4 h-4 text-white/70" />
                        <span className="hidden md:inline text-sm font-medium text-white/70">Filter</span>
                    </button>
                </div>

                {/* Trade Type Toggle */}
                <div className="flex gap-2 mb-6 p-1 bg-black rounded-xl border border-white/10 w-fit">
                    <button className="px-6 py-2 rounded-lg bg-[#D4AF37] text-black font-semibold text-sm transition-all">
                        All Trades
                    </button>
                    <button className="px-6 py-2 rounded-lg text-white/70 hover:bg-white/5 font-semibold text-sm transition-all">
                        Buy Offers
                    </button>
                    <button className="px-6 py-2 rounded-lg text-white/70 hover:bg-white/5 font-semibold text-sm transition-all">
                        Sell Offers
                    </button>
                </div>

                {/* Trades Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {MOCK_TRADES.map((trade) => (
                        <TradeCard key={trade.id} trade={trade} />
                    ))}
                </div>

                {/* Empty State (if no trades) */}
                {MOCK_TRADES.length === 0 && (
                    <div className="text-center py-16">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 mb-4 border border-white/10">
                            <Search className="w-8 h-8 text-white/50" />
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2">No trades found</h3>
                        <p className="text-white/60 mb-6">Try adjusting your search or filters</p>
                        <Link href="/trades/create">
                            <Button variant="primary">Post Your First Trade</Button>
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
