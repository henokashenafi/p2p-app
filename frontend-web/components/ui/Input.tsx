'use client';

import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helperText?: string;
}

export function Input({
    label,
    error,
    helperText,
    className = '',
    ...props
}: InputProps) {
    const baseStyles = 'w-full px-4 py-2.5 rounded-xl border transition-all duration-200 outline-none bg-black text-white placeholder:text-white/50';
    const normalStyles = 'border-white/20 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20';
    const errorStyles = 'bg-[#D4AF37]/10 border-[#D4AF37]/60 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/30';

    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-white/70 mb-1.5">
                    {label}
                </label>
            )}
            <input
                className={`${baseStyles} ${error ? errorStyles : normalStyles} ${className}`}
                {...props}
            />
            {error && (
                <p className="mt-1.5 text-xs text-[#D4AF37] flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {error}
                </p>
            )}
            {helperText && !error && (
                <p className="mt-1.5 text-xs text-white/50">
                    {helperText}
                </p>
            )}
        </div>
    );
}

export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
    helperText?: string;
}

export function TextArea({
    label,
    error,
    helperText,
    className = '',
    ...props
}: TextAreaProps) {
    const baseStyles = 'w-full px-4 py-2.5 rounded-xl border transition-all duration-200 outline-none resize-none bg-black text-white placeholder:text-white/50';
    const normalStyles = 'border-white/20 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20';
    const errorStyles = 'bg-[#D4AF37]/10 border-[#D4AF37]/60 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/30';

    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-white/70 mb-1.5">
                    {label}
                </label>
            )}
            <textarea
                className={`${baseStyles} ${error ? errorStyles : normalStyles} ${className}`}
                {...props}
            />
            {error && (
                <p className="mt-1.5 text-xs text-[#D4AF37] flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {error}
                </p>
            )}
            {helperText && !error && (
                <p className="mt-1.5 text-xs text-white/50">
                    {helperText}
                </p>
            )}
        </div>
    );
}
