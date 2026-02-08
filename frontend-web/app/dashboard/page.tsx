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
        <div className="min-h-screen bg-brand-base p-8 text-white">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold mb-8 text-brand-action">User Dashboard</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-gray-900 border border-gray-800 p-6 rounded-lg">
                        <h2 className="text-xl font-bold mb-4">Profile</h2>
                        <div className="space-y-2">
                            <p><span className="text-gray-400">Username:</span> {account.username}</p>
                            <p><span className="text-gray-400">KYC Status:</span>
                                <span className={`ml-2 px-2 py-0.5 rounded text-xs font-bold ${account.kycStatus === 'APPROVED' ? 'bg-green-900 text-green-400' : 'bg-yellow-900 text-yellow-400'}`}>
                                    {account.kycStatus}
                                </span>
                            </p>
                            <p><span className="text-gray-400">Reputation:</span> ⭐ {account.rating}/5.0</p>
                        </div>
                        {account.kycStatus !== 'APPROVED' && (
                            <Link href="/kyc" className="block mt-4 text-center bg-brand-action text-brand-base font-bold py-2 rounded">
                                Complete KYC
                            </Link>
                        )}
                    </div>

                    <div className="bg-gray-900 border border-gray-800 p-6 rounded-lg">
                        <h2 className="text-xl font-bold mb-4">Statistics</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-gray-800 p-4 rounded text-center">
                                <p className="text-3xl font-bold text-white">{account.tradesCount}</p>
                                <p className="text-xs text-gray-400 uppercase tracking-wide">Trades</p>
                            </div>
                            <div className="bg-gray-800 p-4 rounded text-center">
                                <p className="text-3xl font-bold text-brand-trust">100%</p>
                                <p className="text-xs text-gray-400 uppercase tracking-wide">Completion</p>
                            </div>
                        </div>
                    </div>
                </div>

                <h2 className="text-2xl font-bold mb-4">Recent Activity</h2>
                <div className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-gray-800">
                            <tr>
                                <th className="p-4">Trade ID</th>
                                <th className="p-4">Type</th>
                                <th className="p-4">Amount</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                            <tr className="hover:bg-gray-800/50">
                                <td className="p-4 text-gray-300">#F82A1</td>
                                <td className="p-4 text-green-400 font-bold">BUY</td>
                                <td className="p-4">0.05 BTC</td>
                                <td className="p-4"><span className="bg-blue-900 text-blue-300 px-2 py-1 rounded text-xs">ACCEPTED</span></td>
                                <td className="p-4">
                                    <Link href="/trades/1" className="text-brand-action hover:underline">View</Link>
                                </td>
                            </tr>
                            <tr className="hover:bg-gray-800/50">
                                <td className="p-4 text-gray-300">#A92B3</td>
                                <td className="p-4 text-red-400 font-bold">SELL</td>
                                <td className="p-4">2.5 ETH</td>
                                <td className="p-4"><span className="bg-green-900 text-green-300 px-2 py-1 rounded text-xs">COMPLETED</span></td>
                                <td className="p-4">
                                    <Link href="/trades/2" className="text-brand-action hover:underline">View</Link>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
