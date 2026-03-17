'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, MessageCircle, User } from 'lucide-react';

const navItems = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/trades', label: 'Trades', icon: Search },
    { href: '/messages', label: 'Messages', icon: MessageCircle },
    { href: '/profile', label: 'Profile', icon: User }
];

export function BottomNav() {
    const pathname = usePathname();
    const activeIndex = navItems.findIndex(item => item.href === pathname);

    // Calculate notch position based on active index
    const notchCenterPercent = activeIndex >= 0 ? (activeIndex + 0.5) * (100 / navItems.length) : 50;

    // SVG viewBox width
    const viewWidth = 1000;
    const notchWidth = 60; // Reduced from 140 for tighter curve
    const notchDepth = 70; // Reduced from 40 for less dramatic cutout

    // Calculate notch center position in SVG coordinates
    const notchCenter = (notchCenterPercent / 100) * viewWidth;

    // Create smooth, more circular concave notch path
    const notchPath = `
        M 0,0
        L ${notchCenter - notchWidth},0
        C ${notchCenter - notchWidth * 0.55},0 ${notchCenter - notchWidth * 0.55},${notchDepth} ${notchCenter},${notchDepth}
        C ${notchCenter + notchWidth * 0.55},${notchDepth} ${notchCenter + notchWidth * 0.55},0 ${notchCenter + notchWidth},0
        L ${viewWidth},0
        L ${viewWidth},100
        L 0,100
        Z
    `;

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50">
            <div className="relative mx-auto max-w-screen-xl px-4 pb-safe">
                {/* Subtle glow effect */}
                <div className="absolute -inset-x-4 -bottom-2 h-20 bg-[#D4AF37]/5 blur-2xl pointer-events-none" />

                {/* SVG Background with Dynamic Concave Notch */}
                <svg
                    className="absolute inset-x-0 bottom-0 w-full h-20 drop-shadow-2xl"
                    viewBox={`0 0 ${viewWidth} 100`}
                    preserveAspectRatio="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <defs>
                        <linearGradient id="navGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#000000" />
                            <stop offset="100%" stopColor="#000000" />
                        </linearGradient>
                    </defs>
                    <path
                        d={notchPath}
                        fill="url(#navGradient)"
                        className="transition-all duration-500 ease-out"
                    />
                </svg>

                {/* Navigation Items */}
                <div className="relative flex items-center justify-around h-20">
                    {navItems.map((item, index) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`relative flex flex-col items-center justify-center flex-1 h-full transition-all duration-300 ${isActive ? '-mt-2' : ''
                                    }`}
                            >
                                {/* Active state with elevated icon */}
                                {isActive && (
                                    <div className="absolute -top-0 w-12 h-12 bg-[#D4AF37] rounded-full flex items-center justify-center shadow-lg shadow-[#D4AF37]/30">
                                        <Icon className="w-6 h-6 text-black" strokeWidth={2.5} />
                                    </div>
                                )}

                                {/* Inactive state */}
                                {!isActive && (
                                    <>
                                        <Icon className="w-6 h-6 text-white/50 hover:text-white transition-colors" strokeWidth={2} />
                                        <span className="text-xs mt-1 text-white/50">
                                            {item.label}
                                        </span>
                                    </>
                                )}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
}

export default BottomNav;
