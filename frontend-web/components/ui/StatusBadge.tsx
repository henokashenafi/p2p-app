'use client';

import React from 'react';

export type TradeStatus = 'Pending' | 'Accepted' | 'Delivered' | 'Completed' | 'Dispute Open' | 'Resolved';

export interface StatusBadgeProps {
    status: TradeStatus;
    className?: string;
}

export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
    const statusStyles = {
        'Pending': 'bg-[#D4AF37]/15 text-[#D4AF37] border-[#D4AF37]/40',
        'Accepted': 'bg-[#D4AF37]/15 text-[#D4AF37] border-[#D4AF37]/40',
        'Delivered': 'bg-[#D4AF37]/15 text-[#D4AF37] border-[#D4AF37]/40',
        'Completed': 'bg-[#D4AF37]/15 text-[#D4AF37] border-[#D4AF37]/40',
        'Dispute Open': 'bg-[#D4AF37]/15 text-[#D4AF37] border-[#D4AF37]/40',
        'Resolved': 'bg-[#D4AF37]/15 text-[#D4AF37] border-[#D4AF37]/40'
    };

    const baseStyles = 'px-3 py-1 rounded-full text-xs font-bold border inline-flex items-center gap-1.5';

    return (
        <span className={`${baseStyles} ${statusStyles[status]} ${className}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>
            {status}
        </span>
    );
}
