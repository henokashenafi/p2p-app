'use client';

import Link from 'next/link';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';

export function Navbar() {
    const { isConnected } = useAccount();

    return (
        <nav className="flex items-center justify-between p-4 bg-brand-base border-b border-gray-800">
            <Link href="/" className="text-2xl font-bold text-brand-action">
                Kryptex
            </Link>

            <div className="flex items-center gap-6">
                <Link href="/trades" className="text-gray-300 hover:text-white transition-colors">
                    Browse Trades
                </Link>
                {isConnected && (
                    <Link href="/dashboard" className="text-gray-300 hover:text-white transition-colors">
                        Dashboard
                    </Link>
                )}
            </div>

            <div className="flex items-center gap-4">
                {!isConnected && (
                    <>
                        <Link href="/login" className="text-gray-300 hover:text-white">Login</Link>
                        <Link href="/register" className="bg-brand-action text-brand-base px-4 py-2 rounded font-bold hover:opacity-90 transition-opacity">
                            Register
                        </Link>
                    </>
                )}
                <ConnectButton showBalance={false} />
            </div>
        </nav>
    );
}
