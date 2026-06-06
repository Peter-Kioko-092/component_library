import React from 'react';

const colorStyles = {
    primary: 'bg-violet-500/15 text-violet-300 border border-violet-500/25',
    success: 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/25',
    danger: 'bg-rose-500/15 text-rose-300 border border-rose-500/25',
    warning: 'bg-amber-500/15 text-amber-300 border border-amber-500/25',
    info: 'bg-sky-500/15 text-sky-300 border border-sky-500/25',
    neutral: 'bg-[var(--surface-2)] text-[var(--text-secondary)] border border-[var(--border)]',
    pink: 'bg-pink-500/15 text-pink-300 border border-pink-500/25',
};

const sizeStyles = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-2.5 py-0.5 text-xs',
    lg: 'px-3 py-1 text-sm',
};

export default function Badge({
    children,
    color = 'primary',
    size = 'md',
    dot = false,
    pill = false,
    className = '',
}) {
    const dotColors = {
        primary: 'bg-violet-400',
        success: 'bg-emerald-400',
        danger: 'bg-rose-400',
        warning: 'bg-amber-400',
        info: 'bg-sky-400',
        neutral: 'bg-[var(--text-muted)]',
        pink: 'bg-pink-400',
    };

    return (
        <span
            className={`inline-flex items-center gap-1.5 font-medium tracking-wide ${pill ? 'rounded-full' : 'rounded-md'} ${colorStyles[color] || colorStyles.primary} ${sizeStyles[size] || sizeStyles.md} ${className}`}
        >
            {dot && (
                <span className={`w-1.5 h-1.5 rounded-full ${dotColors[color] || dotColors.primary}`} />
            )}
            {children}
        </span>
    );
}