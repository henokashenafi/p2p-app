'use client';

import PageTransition from '@/components/PageTransition';
import { ArrowUpDown, Search, Filter, ShieldCheck } from 'lucide-react';

export default function TradePage() {
    const trades = [
        { id: 1, user: 'CryptoKing', type: 'Buy', amount: '0.45 ETH', price: '$2,450.00', status: 'Verified', payment: 'Bank Transfer' },
        { id: 2, user: 'EthWhale', type: 'Sell', amount: '1.2 ETH', price: '$2,445.00', status: 'Pro', payment: 'Zelle' },
        { id: 3, user: 'Satoshi_N', type: 'Buy', amount: '500 USDT', price: '$1.00', status: 'Verified', payment: 'PayPal' },
        { id: 4, user: 'MoonWalker', type: 'Sell', amount: '0.1 ETH', price: '$2,460.00', status: 'New', payment: 'Cash App' },
    ];

    return (
        <PageTransition>
            <div className="p-4 space-y-6 pb-28">
                <header className="flex justify-between items-center py-2">
                    <h2 className="text-2xl font-bold text-white">P2P Trading</h2>
                    <div className="flex gap-2">
                        <button className="p-2 rounded-xl bg-black border border-white/10 text-white/60 hover:text-[#D4AF37] transition-colors">
                            <Filter size={20} />
                        </button>
                        <button className="p-2 rounded-xl bg-black border border-white/10 text-white/60 hover:text-[#D4AF37] transition-colors">
                            <Search size={20} />
                        </button>
                    </div>
                </header>

                {/* Trade Toggle */}
                <div className="flex bg-black p-1 rounded-2xl border border-white/10">
                    <button className="flex-1 py-3 px-4 rounded-xl bg-[#D4AF37] text-black font-bold text-sm shadow-lg shadow-[#D4AF37]/20">Buy</button>
                    <button className="flex-1 py-3 px-4 rounded-xl text-white/60 font-bold text-sm hover:text-white transition-colors">Sell</button>
                </div>

                {/* Trade List */}
                <div className="space-y-4">
                    {trades.map((trade) => (
                        <div key={trade.id} className="glass-card p-4 space-y-4 group hover:border-[#D4AF37]/40 transition-colors">
                            <div className="flex justify-between items-start">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-black border border-white/10 flex items-center justify-center font-bold text-[#D4AF37] uppercase">
                                        {trade.user[0]}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-1">
                                            <h4 className="font-bold text-white text-sm">{trade.user}</h4>
                                            {trade.status === 'Pro' && <ShieldCheck size={14} className="text-[#D4AF37]" />}
                                        </div>
                                        <p className="text-[10px] text-white/60">98% completion • 1.2k trades</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-lg font-black text-white">{trade.price}</p>
                                    <p className="text-[10px] text-white/60">Market Avg: $2,452</p>
                                </div>
                            </div>

                            <div className="flex justify-between items-end pt-2 border-t border-white/10">
                                <div>
                                    <p className="text-[10px] text-white/60 uppercase font-bold tracking-wider">Available</p>
                                    <p className="text-sm font-medium text-white">{trade.amount}</p>
                                    <div className="mt-1 px-2 py-0.5 rounded-md bg-white/10 inline-block">
                                        <p className="text-[10px] text-white/60">{trade.payment}</p>
                                    </div>
                                </div>
                                <button className="px-6 py-2 bg-[#D4AF37] rounded-xl text-xs font-bold text-black hover:opacity-90 transition-all active:scale-95 shadow-lg shadow-[#D4AF37]/20">
                                    {trade.type}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </PageTransition>
    );
}
