'use client';

export default function AdminDashboardPage() {
    return (
        <div className="min-h-screen bg-black p-8 text-white">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold mb-8 text-[#D4AF37]">Admin Dashboard</h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-black border border-white/10 p-6 rounded-lg">
                        <h3 className="text-white/60 uppercase text-xs mb-2">Total Users</h3>
                        <p className="text-4xl font-bold">1,245</p>
                    </div>
                    <div className="bg-black border border-white/10 p-6 rounded-lg">
                        <h3 className="text-white/60 uppercase text-xs mb-2">Active Trades</h3>
                        <p className="text-4xl font-bold text-[#D4AF37]">342</p>
                    </div>
                    <div className="bg-black border border-white/10 p-6 rounded-lg">
                        <h3 className="text-white/60 uppercase text-xs mb-2">Open Disputes</h3>
                        <p className="text-4xl font-bold text-[#D4AF37]">5</p>
                    </div>
                </div>

                <h2 className="text-2xl font-bold mb-4">Dispute Resolution Queue</h2>
                <div className="bg-black border border-white/10 rounded-lg overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-white/5">
                            <tr>
                                <th className="p-4">User</th>
                                <th className="p-4">KYC Status</th>
                                <th className="p-4">Trade ID</th>
                                <th className="p-4">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            <tr className="hover:bg-white/5">
                                <td className="p-4">
                                    <p className="font-bold">BadActor99</p>
                                    <span className="text-xs text-white/60">bad@example.com</span>
                                </td>
                                <td className="p-4"><span className="bg-[#D4AF37]/15 text-[#D4AF37] px-2 py-1 rounded text-xs">REJECTED</span></td>
                                <td className="p-4 text-white/70">#D9283</td>
                                <td className="p-4">
                                    <button className="bg-[#D4AF37] text-black px-3 py-1 rounded hover:opacity-90 mr-2">Ban</button>
                                    <button className="bg-black text-[#D4AF37] border border-[#D4AF37]/60 px-3 py-1 rounded hover:bg-[#D4AF37]/10">View</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
