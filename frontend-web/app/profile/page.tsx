'use client';

import PageTransition from '@/components/PageTransition';
import { User, Shield, Settings, HelpCircle, LogOut, ChevronRight, Camera, Bell } from 'lucide-react';
import { useAccount, useDisconnect } from 'wagmi';

export default function ProfilePage() {
    const { address, isConnected } = useAccount();
    const { disconnect } = useDisconnect();

    const menuItems = [
        { icon: Bell, label: 'Notifications', value: '4 New', color: 'text-[#D4AF37]' },
        { icon: Shield, label: 'Security & Verification', value: 'Level 2', color: 'text-[#D4AF37]' },
        { icon: Settings, label: 'App Settings', color: 'text-[#D4AF37]' },
        { icon: HelpCircle, label: 'Support Center', color: 'text-[#D4AF37]' },
    ];

    return (
        <PageTransition>
            <div className="p-4 space-y-8 pb-28">
                <header className="text-center pt-8">
                    <div className="relative inline-block">
                        <div className="w-28 h-28 rounded-[2.5rem] bg-black border-2 border-white/10 flex items-center justify-center group cursor-pointer relative overflow-hidden">
                            <User size={48} className="text-white/40 group-hover:text-[#D4AF37] transition-colors" />
                            <div className="absolute inset-0 bg-[#D4AF37] opacity-0 group-hover:opacity-10 transition-opacity"></div>
                        </div>
                        <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-[#D4AF37] rounded-2xl flex items-center justify-center text-black border-4 border-black shadow-lg active:scale-90 transition-transform">
                            <Camera size={18} />
                        </button>
                    </div>
                    <h2 className="text-2xl font-black text-white mt-6">Henok A.</h2>
                    <p className="text-white/60 text-xs font-bold uppercase tracking-widest mt-1">Verified Trader</p>
                </header>

                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-4">
                    <StatBox label="Total trades" value="482" />
                    <StatBox label="Success rate" value="99%" />
                    <StatBox label="Avg runtime" value="4m" />
                </div>

                {/* Menu Items */}
                <div className="space-y-3">
                    {menuItems.map((item) => (
                        <div key={item.label} className="glass-card p-5 flex items-center justify-between hover:border-[#D4AF37]/40 transition-all cursor-pointer group">
                            <div className="flex items-center gap-4">
                                <div className={`p-2 rounded-xl bg-black border border-white/10 ${item.color}`}>
                                    <item.icon size={20} />
                                </div>
                                <h4 className="font-bold text-white text-sm group-hover:text-[#D4AF37] transition-colors">{item.label}</h4>
                            </div>
                            <div className="flex items-center gap-3">
                                {item.value && <span className="text-[10px] font-black text-white/60 px-2 py-1 bg-black rounded-lg border border-white/10">{item.value}</span>}
                                <ChevronRight size={16} className="text-white/40 group-hover:text-[#D4AF37] transition-colors" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Logout */}
                <button
                    onClick={() => disconnect()}
                    className="w-full h-14 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-[1.5rem] flex items-center justify-center gap-3 text-[#D4AF37] font-black text-sm hover:bg-[#D4AF37]/20 transition-all group"
                >
                    <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" />
                    Logout
                </button>
            </div>
        </PageTransition>
    );
}

const StatBox = ({ label, value }: { label: string, value: string }) => (
    <div className="bg-black border border-white/10 rounded-3xl p-4 text-center">
        <p className="text-white font-black text-lg">{value}</p>
        <p className="text-[10px] text-white/60 font-bold uppercase mt-1">{label}</p>
    </div>
);
