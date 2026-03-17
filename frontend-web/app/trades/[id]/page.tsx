'use client';

import { use, useState, useEffect } from 'react';
import { ChatBox } from '../../../components/ChatBox';

export default function TradeDetailPage({ params }: { params: Promise<{ id: string }> }) {
    // Unwrap params using React.use()
    const { id } = use(params);

    // Mock Trade Data
    const trade = {
        id,
        type: 'SELL',
        crypto: 'ETH',
        amount: '1.5',
        price: '3000',
        poster: 'Alice',
        status: 'ACCEPTED', // PENDING, ACCEPTED, DELIVERED, COMPLETED, DISPUTE
    };

    return (
        <div className="min-h-screen bg-black p-8 text-white">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Trade Info Column */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-black border border-white/10 rounded-lg p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h1 className="text-2xl font-bold">Trade #{id}</h1>
                            <span className="bg-[#D4AF37]/15 text-[#D4AF37] px-3 py-1 rounded text-sm font-bold">
                                {trade.status}
                            </span>
                        </div>

                        <div className="grid grid-cols-2 gap-6 mb-6">
                            <div>
                                <p className="text-white/60 text-sm">Amount</p>
                                <p className="text-xl font-bold">{trade.amount} {trade.crypto}</p>
                            </div>
                            <div>
                                <p className="text-white/60 text-sm">Price</p>
                                <p className="text-xl font-bold text-[#D4AF37]">${trade.price}</p>
                            </div>
                            <div>
                                <p className="text-white/60 text-sm">Seller</p>
                                <p className="text-lg">{trade.poster}</p>
                            </div>
                        </div>

                        <div className="bg-white/5 p-4 rounded border border-[#D4AF37]/30">
                            <h3 className="font-bold mb-2 text-[#D4AF37]">Action Required</h3>
                            <p className="text-white/70 text-sm mb-4">
                                Please transfer <strong>${trade.price}</strong> via Bank Transfer to the seller.
                                Once sent, click "Mark as Paid".
                            </p>
                            <div className="flex gap-4">
                                <button className="bg-[#D4AF37] text-black font-bold px-4 py-2 rounded hover:opacity-90">
                                    Mark as Paid
                                </button>
                                <button className="bg-black text-[#D4AF37] border border-[#D4AF37]/60 px-4 py-2 rounded hover:bg-[#D4AF37]/10">
                                    Raise Dispute
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Chat Column */}
                <div className="lg:col-span-1">
                    <ChatBox tradeId={id} />
                </div>

            </div>
        </div>
    );
}
