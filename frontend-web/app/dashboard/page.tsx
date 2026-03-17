'use client';

import Link from 'next/link';

export default function DashboardPage() {
    const account = {
        username: 'TestUser',
        kycStatus: 'APPROVED',
        tradesCount: 12,
        rating: 4.8
    };

    return (
        <div className="min-h-screen bg-black p-8 text-white">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold mb-8 text-[#D4AF37]">User Dashboard</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-black border border-white/10 p-6 rounded-lg">
                        <h2 className="text-xl font-bold mb-4">Profile</h2>
                        <div className="space-y-2">
                            <p><span className="text-white/60">Username:</span> {account.username}</p>
                            <p><span className="text-white/60">KYC Status:</span>
                                <span className="ml-2 px-2 py-0.5 rounded text-xs font-bold bg-[#D4AF37]/15 text-[#D4AF37]">
                                    {account.kycStatus}
                                </span>
                            </p>
                            <p><span className="text-white/60">Reputation:</span> ⭐ {account.rating}/5.0</p>
                        </div>
                        {account.kycStatus !== 'APPROVED' && (
                            <Link href="/kyc" className="block mt-4 text-center bg-[#D4AF37] text-black font-bold py-2 rounded">
                                Complete KYC
                            </Link>
                        )}
                    </div>

                    <div className="bg-black border border-white/10 p-6 rounded-lg">
                        <h2 className="text-xl font-bold mb-4">Statistics</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white/5 p-4 rounded text-center border border-white/10">
                                <p className="text-3xl font-bold text-white">{account.tradesCount}</p>
                                <p className="text-xs text-white/60 uppercase tracking-wide">Trades</p>
                            </div>
                            <div className="bg-white/5 p-4 rounded text-center border border-white/10">
                                <p className="text-3xl font-bold text-[#D4AF37]">100%</p>
                                <p className="text-xs text-white/60 uppercase tracking-wide">Completion</p>
                            </div>
                        </div>
                    </div>
                </div>

                <h2 className="text-2xl font-bold mb-4">Recent Activity</h2>
                <div className="bg-black border border-white/10 rounded-lg overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-white/5">
                            <tr>
                                <th className="p-4">Trade ID</th>
                                <th className="p-4">Type</th>
                                <th className="p-4">Amount</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            <tr className="hover:bg-white/5">
                                <td className="p-4 text-white/70">#F82A1</td>
                                <td className="p-4 text-[#D4AF37] font-bold">BUY</td>
                                <td className="p-4">0.05 BTC</td>
                                <td className="p-4"><span className="bg-[#D4AF37]/15 text-[#D4AF37] px-2 py-1 rounded text-xs">ACCEPTED</span></td>
                                <td className="p-4">
                                    <Link href="/trades/1" className="text-[#D4AF37] hover:underline">View</Link>
                                </td>
                            </tr>
                            <tr className="hover:bg-white/5">
                                <td className="p-4 text-white/70">#A92B3</td>
                                <td className="p-4 text-[#D4AF37] font-bold">SELL</td>
                                <td className="p-4">2.5 ETH</td>
                                <td className="p-4"><span className="bg-[#D4AF37]/15 text-[#D4AF37] px-2 py-1 rounded text-xs">COMPLETED</span></td>
                                <td className="p-4">
                                    <Link href="/trades/2" className="text-[#D4AF37] hover:underline">View</Link>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
