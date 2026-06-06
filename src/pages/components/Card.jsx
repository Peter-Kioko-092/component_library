import React from 'react';

const variantStyles = {
    default: 'bg-[var(--surface)] border border-[var(--border)]',
    elevated: 'bg-[var(--surface)] border border-[var(--border)] shadow-2xl shadow-black/40',
    outlined: 'bg-transparent border-2 border-[var(--border)] hover:border-[var(--accent)]/50 transition-colors duration-300',
    ghost: 'bg-[var(--surface-2)]/50',
    glass: 'bg-white/5 backdrop-blur-sm border border-white/10',
};

const sizeStyles = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
};

export default function Card({
    children,
    variant = 'default',
    size = 'md',
    hoverable = false,
    className = '',
    onClick,
}) {
    const hoverClass = hoverable ? 'hover:-translate-y-1 hover:shadow-2xl hover:shadow-violet-900/20 cursor-pointer transition-all duration-300' : '';

    return (
        <div
            onClick={onClick}
            className={`rounded-xl ${variantStyles[variant] || variantStyles.default} ${sizeStyles[size] || sizeStyles.md} ${hoverClass} ${className}`}
        >
            {children}
        </div>
    );
}

Card.Header = function CardHeader({ children, className = '' }) {
    return (
        <div className={`mb-4 pb-4 border-b border-[var(--border)] ${className}`}>
            {children}
        </div>
    );
};

Card.Title = function CardTitle({ children, className = '' }) {
    return (
        <h3 className={`font-semibold text-[var(--text-primary)] font-[Syne] ${className}`}>
            {children}
        </h3>
    );
};

Card.Body = function CardBody({ children, className = '' }) {
    return (
        <div className={`text-[var(--text-secondary)] text-sm leading-relaxed ${className}`}>
            {children}
        </div>
    );
};

Card.Footer = function CardFooter({ children, className = '' }) {
    return (
        <div className={`mt-4 pt-4 border-t border-[var(--border)] ${className}`}>
            {children}
        </div>
    );
};