'use client';

export default function AdminDashboardPage() {
    return (
        <div className="min-h-screen bg-brand-base p-8 text-white">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold mb-8 text-red-500">Admin Dashboard</h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-gray-900 border border-gray-800 p-6 rounded-lg">
                        <h3 className="text-gray-400 uppercase text-xs mb-2">Total Users</h3>
                        <p className="text-4xl font-bold">1,245</p>
                    </div>
                    <div className="bg-gray-900 border border-gray-800 p-6 rounded-lg">
                        <h3 className="text-gray-400 uppercase text-xs mb-2">Active Trades</h3>
                        <p className="text-4xl font-bold text-brand-action">342</p>
                    </div>
                    <div className="bg-gray-900 border border-gray-800 p-6 rounded-lg">
                        <h3 className="text-gray-400 uppercase text-xs mb-2">Open Disputes</h3>
                        <p className="text-4xl font-bold text-red-500">5</p>
                    </div>
                </div>

                <h2 className="text-2xl font-bold mb-4">Dispute Resolution Queue</h2>
                <div className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-gray-800">
                            <tr>
                                <th className="p-4">User</th>
                                <th className="p-4">KYC Status</th>
                                <th className="p-4">Trade ID</th>
                                <th className="p-4">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                            <tr className="hover:bg-gray-800/50">
                                <td className="p-4">
                                    <p className="font-bold">BadActor99</p>
                                    <span className="text-xs text-gray-500">bad@example.com</span>
                                </td>
                                <td className="p-4"><span className="bg-red-900 text-red-300 px-2 py-1 rounded text-xs">REJECTED</span></td>
                                <td className="p-4 text-gray-300">#D9283</td>
                                <td className="p-4">
                                    <button className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 mr-2">Ban</button>
                                    <button className="bg-brand-action text-brand-base px-3 py-1 rounded hover:opacity-90">View</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
