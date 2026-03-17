'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Home, ArrowRightLeft, LayoutDashboard, User } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';

export function Navbar() {
    const { isConnected } = useAccount();

    return (
        <>
            {/* --- TOP BAR (Logo & Wallet) --- */}
            <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between p-6 pointer-events-none">
                {/* Logo */}
                <Link href="/" className="pointer-events-auto text-2xl font-bold text-[#D4AF37] drop-shadow-lg">
                    Kryptex
                </Link>

                {/* Auth & Connect - Kept at top for better UX */}
                <div className="pointer-events-auto flex items-center gap-4">
                    {!isConnected && (
                        <div className="hidden md:flex gap-4">
                            <Link href="/login" className="text-white/70 hover:text-white pt-2">Login</Link>
                            <Link href="/register" className="bg-[#D4AF37] text-black px-4 py-2 rounded font-bold hover:opacity-90">
                                Register
                            </Link>
                        </div>
                    )}
                    <ConnectButton showBalance={false} accountStatus="avatar" chainStatus="none" />
                </div>
            </header>

            {/* --- BOTTOM FLOATING NAV (Animated) --- */}
            <BottomNav isConnected={isConnected} />
        </>
    );
}

function BottomNav({ isConnected }: { isConnected: boolean }) {
    const pathname = usePathname();
    const [activeTab, setActiveTab] = useState(pathname);

    useEffect(() => {
        setActiveTab(pathname);
    }, [pathname]);

    const navItems = [
        { name: 'Home', href: '/', icon: Home },
        { name: 'Trades', href: '/trades', icon: ArrowRightLeft },
        ...(isConnected ? [{ name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard }] : []),
        // Mobile users might need a login link in the bar if not connected
        ...(!isConnected ? [{ name: 'Login', href: '/login', icon: User }] : []),
    ];

    // IMPORTANT: This color must match your PAGE background color to create the "cutout" illusion.
    // The app uses solid black for the minimalist theme.
    const bgColorClass = "#000000";

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-4 pb-6">
            <nav className="relative flex items-center justify-around w-full h-20 px-6 bg-black border border-white/10 rounded-2xl shadow-2xl mx-auto max-w-7xl">

                {navItems.map((item) => {
                    const isActive = activeTab === item.href;
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setActiveTab(item.href)}
                            className="relative flex flex-col items-center justify-center w-12 h-12 z-10"
                        >
                            {/* ANIMATED ACTIVE CIRCLE */}
                            {isActive && (
                                <motion.div
                                    layoutId="bubble"
                                    className="absolute -top-10 w-16 h-16 bg-black rounded-full border-[6px] flex items-center justify-center"
                                    style={{ borderColor: bgColorClass }} // Dynamic border color
                                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                                >
                                    {/* These pseudo-elements create the fluid curve connecting the circle to the bar */}

                                    {/* Left Curve */}
                                    <div
                                        className="absolute top-1/2 -left-[22px] w-5 h-5 rounded-tr-[20px] bg-transparent"
                                        style={{ boxShadow: `4px -4px 0 4px ${bgColorClass}` }}
                                    />
                                    {/* Right Curve */}
                                    <div
                                        className="absolute top-1/2 -right-[22px] w-5 h-5 rounded-tl-[20px] bg-transparent"
                                        style={{ boxShadow: `-4px -4px 0 4px ${bgColorClass}` }}
                                    />

                                    {/* Active Icon */}
                                    <Icon size={24} className="text-[#D4AF37] relative z-20" />
                                </motion.div>
                            )}

                            {/* INACTIVE ICON */}
                            {!isActive && (
                                <span className="text-white/50 hover:text-white transition-colors duration-200">
                                    <Icon size={24} />
                                </span>
                            )}
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
}
