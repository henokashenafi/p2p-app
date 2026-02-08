'use client';

import Link from 'next/link';

interface TradeProps {
    id: string;
    type: 'BUY' | 'SELL';
    crypto: string;
    amount: string;
    price: string;
    paymentMethod: string;
    seller: string;
}

export function TradeCard({ trade }: { trade: TradeProps }) {
    const isBuy = trade.type === 'BUY';

    return (
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:border-brand-action transition-colors">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <span className={`px-2 py-1 rounded text-xs font-bold ${isBuy ? 'bg-green-900 text-green-400' : 'bg-red-900 text-red-400'}`}>
                        {trade.type} {trade.crypto}
                    </span>
                    <h3 className="text-xl font-bold text-white mt-2">{trade.amount} {trade.crypto}</h3>
                </div>
                <div className="text-right">
                    <p className="text-gray-400 text-sm">Price</p>
                    <p className="text-lg font-bold text-brand-trust">${trade.price}</p>
                </div>
            </div>

            <div className="flex justify-between items-center text-sm text-gray-400 mb-6">
                <span>By: {trade.seller}</span>
                <span>{trade.paymentMethod}</span>
            </div>

            <Link
                href={`/trades/${trade.id}`}
                className="block w-full text-center bg-gray-800 hover:bg-brand-action hover:text-brand-base text-brand-action font-bold py-2 rounded transition-colors"
            >
                View Details
            </Link>
        </div>
    );
}
