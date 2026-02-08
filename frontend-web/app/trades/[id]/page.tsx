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
        <div className="min-h-screen bg-brand-base p-8 text-white">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Trade Info Column */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h1 className="text-2xl font-bold">Trade #{id}</h1>
                            <span className="bg-blue-900 text-blue-300 px-3 py-1 rounded text-sm font-bold">
                                {trade.status}
                            </span>
                        </div>

                        <div className="grid grid-cols-2 gap-6 mb-6">
                            <div>
                                <p className="text-gray-400 text-sm">Amount</p>
                                <p className="text-xl font-bold">{trade.amount} {trade.crypto}</p>
                            </div>
                            <div>
                                <p className="text-gray-400 text-sm">Price</p>
                                <p className="text-xl font-bold text-brand-trust">${trade.price}</p>
                            </div>
                            <div>
                                <p className="text-gray-400 text-sm">Seller</p>
                                <p className="text-lg">{trade.poster}</p>
                            </div>
                        </div>

                        <div className="bg-gray-800/50 p-4 rounded border border-gray-700">
                            <h3 className="font-bold mb-2 text-brand-action">Action Required</h3>
                            <p className="text-gray-300 text-sm mb-4">
                                Please transfer <strong>${trade.price}</strong> via Bank Transfer to the seller.
                                Once sent, click "Mark as Paid".
                            </p>
                            <div className="flex gap-4">
                                <button className="bg-brand-action text-brand-base font-bold px-4 py-2 rounded hover:opacity-90">
                                    Mark as Paid
                                </button>
                                <button className="bg-red-900/50 text-red-400 border border-red-900 px-4 py-2 rounded hover:bg-red-900/80">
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
