'use client';

import React from 'react';

export interface CardProps {
    children: React.ReactNode;
    className?: string;
    variant?: 'default' | 'glass' | 'elevated';
    onClick?: () => void;
}

export function Card({ children, className = '', variant = 'default', onClick }: CardProps) {
    const baseStyles = 'rounded-2xl transition-all duration-200';

    const variantStyles = {
        default: 'bg-black border border-white/10 shadow-sm shadow-black/40 hover:border-white/20',
        glass: 'bg-black/60 backdrop-blur-md border border-white/10 hover:border-[#D4AF37]/40',
        elevated: 'bg-black shadow-lg shadow-black/40 hover:shadow-black/60 border border-white/10'
    };

    const interactiveStyles = onClick ? 'cursor-pointer hover:scale-[1.01]' : '';

    return (
        <div
            className={`${baseStyles} ${variantStyles[variant]} ${interactiveStyles} ${className}`}
            onClick={onClick}
        >
            {children}
        </div>
    );
}

export interface CardHeaderProps {
    children: React.ReactNode;
    className?: string;
}

export function CardHeader({ children, className = '' }: CardHeaderProps) {
    return (
        <div className={`p-4 border-b border-white/10 ${className}`}>
            {children}
        </div>
    );
}

export interface CardBodyProps {
    children: React.ReactNode;
    className?: string;
}

export function CardBody({ children, className = '' }: CardBodyProps) {
    return (
        <div className={`p-4 ${className}`}>
            {children}
        </div>
    );
}

export interface CardFooterProps {
    children: React.ReactNode;
    className?: string;
}

export function CardFooter({ children, className = '' }: CardFooterProps) {
    return (
        <div className={`p-4 border-t border-white/10 ${className}`}>
            {children}
        </div>
    );
}
