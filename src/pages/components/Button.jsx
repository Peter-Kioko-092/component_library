'use client';

import React from 'react';

const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3.5 text-base',
};

const variantClasses = {
    solid: {
        primary: 'bg-[var(--accent)] text-white hover:bg-violet-500 shadow-lg shadow-violet-900/30',
        secondary: 'bg-[var(--surface-2)] text-[var(--text-primary)] hover:bg-[var(--border)] border border-[var(--border)]',
        danger: 'bg-rose-600 text-white hover:bg-rose-500 shadow-lg shadow-rose-900/30',
        success: 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-lg shadow-emerald-900/30',
        ghost: 'bg-transparent text-[var(--text-secondary)] hover:bg-[var(--surface-2)] hover:text-[var(--text-primary)]',
    },
    outline: {
        primary: 'border border-[var(--accent)] text-[var(--accent)] hover:bg-violet-950/40',
        secondary: 'border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--text-muted)]',
        danger: 'border border-rose-600 text-rose-400 hover:bg-rose-950/40',
        success: 'border border-emerald-600 text-emerald-400 hover:bg-emerald-950/40',
        ghost: 'border border-transparent text-[var(--text-secondary)] hover:border-[var(--border)]',
    },
};

export default function Button({
    children,
    size = 'md',
    variant = 'solid',
    color = 'primary',
    disabled = false,
    loading = false,
    fullWidth = false,
    onClick,
    className = '',
}) {
    const base = 'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 cursor-pointer select-none tracking-wide focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40 active:scale-95';
    const disabledClass = 'opacity-40 cursor-not-allowed pointer-events-none';
    const widthClass = fullWidth ? 'w-full' : '';

    const colorMap = variantClasses[variant] || variantClasses.solid;
    const colorClass = colorMap[color] || colorMap.primary;

    return (
        <button
            onClick={onClick}
            disabled={disabled || loading}
            className={`${base} ${sizeClasses[size] || sizeClasses.md} ${colorClass} ${(disabled || loading) ? disabledClass : ''} ${widthClass} ${className}`}
        >
            {loading && (
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
            )}
            {children}
        </button>
    );
}