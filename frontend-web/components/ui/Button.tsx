'use client';

import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'buy' | 'sell' | 'primary' | 'secondary' | 'disabled';
    children: React.ReactNode;
    isDisabled?: boolean;
    tooltip?: string;
}

export function Button({
    variant = 'primary',
    children,
    isDisabled = false,
    tooltip,
    className = '',
    ...props
}: ButtonProps) {
    const baseStyles = 'px-6 py-2 rounded-xl font-bold transition-all duration-200 ease-out active:scale-95 disabled:cursor-not-allowed disabled:active:scale-100';

    const variantStyles = {
        buy: 'bg-[#D4AF37] text-black hover:bg-[#D4AF37]/90 shadow-lg shadow-[#D4AF37]/20 disabled:bg-white/10 disabled:text-white/40 disabled:shadow-none',
        sell: 'bg-[#D4AF37] text-black hover:bg-[#D4AF37]/90 shadow-lg shadow-[#D4AF37]/20 disabled:bg-white/10 disabled:text-white/40 disabled:shadow-none',
        primary: 'bg-[#D4AF37] text-black hover:bg-[#D4AF37]/90 shadow-lg shadow-[#D4AF37]/20 disabled:bg-white/10 disabled:text-white/40 disabled:shadow-none',
        secondary: 'bg-black text-white hover:border-[#D4AF37] border border-white/20 disabled:bg-white/10 disabled:text-white/40 disabled:border-transparent',
        disabled: 'bg-white/10 text-white/40 cursor-not-allowed'
    };

    const buttonClass = `${baseStyles} ${variantStyles[isDisabled ? 'disabled' : variant]} ${className}`;

    return (
        <div className="relative inline-block group">
            <button
                className={buttonClass}
                disabled={isDisabled || variant === 'disabled'}
                {...props}
            >
                {children}
            </button>
            {tooltip && isDisabled && (
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-black text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 border border-white/20">
                    {tooltip}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-black"></div>
                </div>
            )}
        </div>
    );
}
