'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreateTradePage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        type: 'SELL',
        crypto: 'ETH',
        amount: '',
        price: '',
        paymentMethod: 'Bank Transfer'
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Creating trade:', formData);
        // TODO: Connect to backend and Smart Contract
        router.push('/trades');
    };

    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-4">
            <div className="w-full max-w-lg bg-black border border-white/10 rounded-lg p-8">
                <h1 className="text-2xl font-bold text-[#D4AF37] mb-6">Post a New Trade</h1>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-white/60 text-sm mb-1">I want to</label>
                            <select
                                value={formData.type}
                                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                className="w-full bg-black text-white rounded p-2 border border-white/20"
                            >
                                <option value="SELL">Sell</option>
                                <option value="BUY">Buy</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-white/60 text-sm mb-1">Crypto</label>
                            <select
                                value={formData.crypto}
                                onChange={(e) => setFormData({ ...formData, crypto: e.target.value })}
                                className="w-full bg-black text-white rounded p-2 border border-white/20"
                            >
                                <option value="ETH">ETH</option>
                                <option value="BTC">BTC</option>
                                <option value="USDT">USDT</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-white/60 text-sm mb-1">Amount</label>
                        <input
                            type="number"
                            step="any"
                            value={formData.amount}
                            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                            className="w-full bg-black text-white rounded p-2 border border-white/20 focus:border-[#D4AF37] outline-none"
                            placeholder="0.00"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-white/60 text-sm mb-1">Price (USD)</label>
                        <input
                            type="number"
                            step="any"
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                            className="w-full bg-black text-white rounded p-2 border border-white/20 focus:border-[#D4AF37] outline-none"
                            placeholder="0.00"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-white/60 text-sm mb-1">Payment Method</label>
                        <input
                            type="text"
                            value={formData.paymentMethod}
                            onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                            className="w-full bg-black text-white rounded p-2 border border-white/20 focus:border-[#D4AF37] outline-none"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-[#D4AF37] text-black font-bold py-3 rounded hover:opacity-90 transition-opacity mt-4"
                    >
                        Create Trade
                    </button>
                </form>
            </div>
        </div>
    );
}
