'use client';

import PageTransition from '@/components/PageTransition';
import { Wallet, ArrowUpRight, ArrowDownLeft, RefreshCcw, CreditCard, ChevronRight } from 'lucide-react';
import { useAccount, useBalance } from 'wagmi';

export default function WalletPage() {
    const { address, isConnected } = useAccount();
    const { data: balanceData } = useBalance({ address });

    const assets = [
        { name: 'Ethereum', symbol: 'ETH', balance: isConnected ? parseFloat(balanceData?.formatted || '0').toFixed(4) : '0.0000', price: '$2,450.00', change: '+2.4%', color: 'bg-[#D4AF37]' },
        { name: 'Tether', symbol: 'USDT', balance: '1,240.50', price: '$1.00', change: '0.0%', color: 'bg-[#D4AF37]' },
        { name: 'USD Coin', symbol: 'USDC', balance: '500.00', price: '$1.00', change: '0.0%', color: 'bg-[#D4AF37]' },
        { name: 'Bitcoin', symbol: 'BTC', balance: '0.0000', price: '$45,200.00', change: '-1.2%', color: 'bg-[#D4AF37]' },
    ];

    return (
        <PageTransition>
            <div className="p-4 space-y-6 pb-28">
                <header className="py-2">
                    <h2 className="text-2xl font-bold text-white">My Wallet</h2>
                    <p className="text-xs text-white/60 mt-1">{address ? `${address.slice(0, 6)}...${address.slice(-4)}` : 'Connect wallet to view assets'}</p>
                </header>

                {/* Card View */}
                <div className="relative group">
                    <div className="w-full h-52 rounded-[2.5rem] bg-black border border-white/10 p-8 flex flex-col justify-between overflow-hidden relative z-10 transition-transform duration-500 group-hover:-translate-y-1">
                        <div className="absolute top-0 right-0 p-8">
                            <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
                                <CreditCard className="text-[#D4AF37]" strokeWidth={1.5} />
                            </div>
                        </div>

                        <div>
                            <p className="text-xs font-bold text-white/60 uppercase tracking-widest mb-1">Total Assets</p>
                            <h3 className="text-4xl font-black text-white">$4,260.45</h3>
                        </div>

                        <div className="flex gap-4">
                            <button className="flex-1 h-12 bg-[#D4AF37] text-black rounded-2xl font-bold text-xs flex items-center justify-center gap-2 transition-transform active:scale-95">
                                <ArrowUpRight size={16} /> Send
                            </button>
                            <button className="flex-1 h-12 bg-black text-white rounded-2xl font-bold text-xs flex items-center justify-center gap-2 transition-transform active:scale-95 border border-white/20">
                                <ArrowDownLeft size={16} /> Receive
                            </button>
                        </div>
                    </div>

                    {/* Decorative elements behind card */}
                    <div className="absolute top-4 left-4 right-4 bottom-0 bg-[#D4AF37]/15 rounded-[2.5rem] -z-0 blur-xl opacity-50"></div>
                </div>

                {/* Asset List */}
                <div>
                    <h3 className="font-bold text-lg text-white mb-4">Assets</h3>
                    <div className="space-y-3">
                        {assets.map((asset) => (
                            <div key={asset.symbol} className="glass-card p-4 flex items-center justify-between hover:border-[#D4AF37]/40 transition-all cursor-pointer group">
                                <div className="flex items-center gap-4">
                                    <div className={`w-12 h-12 rounded-2xl ${asset.color} flex items-center justify-center text-black shadow-lg shadow-black/20`}>
                                        <div className="w-6 h-6 rounded-full bg-black/10"></div>
                                    </div>
                                    <div>
                                        <h4 className="font-heavy text-white group-hover:text-[#D4AF37] transition-colors">{asset.name}</h4>
                                        <p className="text-xs text-white/60">{asset.balance} {asset.symbol}</p>
                                    </div>
                                </div>
                                <div className="text-right flex items-center gap-4">
                                    <div>
                                        <p className="font-bold text-white">{asset.price}</p>
                                        <p className={`text-[10px] font-bold ${asset.change.startsWith('+') ? 'text-[#D4AF37]' : 'text-white/60'}`}>
                                            {asset.change}
                                        </p>
                                    </div>
                                    <ChevronRight size={16} className="text-white/40" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </PageTransition>
    );
}
