'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Repeat, Wallet, MessageSquare, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const Sidebar = () => {
    const pathname = usePathname();

    const navItems = [
        { name: 'Home', href: '/', icon: Home },
        { name: 'Trade', href: '/trade', icon: Repeat },
        { name: 'Wallet', href: '/wallet', icon: Wallet },
        { name: 'Chat', href: '/chat', icon: MessageSquare },
        { name: 'Profile', href: '/profile', icon: User },
    ];

    return (
        <div className="hidden md:flex flex-col w-64 h-screen bg-black border-r border-white/10 fixed left-0 top-0 text-white z-50">
            <div className="flex items-center gap-2 p-6 text-white">
                <div className="w-8 h-8 rounded-full bg-[#D4AF37] flex items-center justify-center">
                    <span className="font-bold text-xs text-black">K</span>
                </div>
                <h1 className="font-bold text-xl text-white">Kryptex</h1>
            </div>

            <nav className="flex-1 space-y-2 px-3">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
                                isActive ? "bg-[#D4AF37]/10 text-[#D4AF37]" : "text-white/60 hover:text-white hover:bg-white/5"
                            )}
                        >
                            {isActive && (
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-[#D4AF37] rounded-r-full" />
                            )}
                            <Icon size={20} className={cn(isActive ? "text-[#D4AF37]" : "text-white/60 group-hover:text-white")} />
                            <span className={cn("font-medium", isActive ? "text-[#D4AF37]" : "text-white/60 group-hover:text-white")}>{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-auto p-4 border-t border-white/10">
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 cursor-pointer">
                    <div className="w-8 h-8 rounded-full bg-white/10"></div>
                    <div>
                        <p className="text-sm font-medium text-white">User</p>
                        <p className="text-xs text-white/60">View Profile</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
