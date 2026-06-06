'use client';

import React, { useState } from 'react';

const typeStyles = {
    info: { wrap: 'bg-sky-500/10 border border-sky-500/25 text-sky-200', icon: '💡', iconBg: 'bg-sky-500/20' },
    success: { wrap: 'bg-emerald-500/10 border border-emerald-500/25 text-emerald-200', icon: '✓', iconBg: 'bg-emerald-500/20' },
    warning: { wrap: 'bg-amber-500/10 border border-amber-500/25 text-amber-200', icon: '⚠', iconBg: 'bg-amber-500/20' },
    danger: { wrap: 'bg-rose-500/10 border border-rose-500/25 text-rose-200', icon: '✕', iconBg: 'bg-rose-500/20' },
};

export default function Alert({
    type = 'info',
    title,
    children,
    dismissible = false,
    className = '',
}) {
    const [visible, setVisible] = useState(true);
    const styles = typeStyles[type] || typeStyles.info;

    if (!visible) return null;

    return (
        <div
            role="alert"
            className={`flex gap-3 rounded-xl p-4 ${styles.wrap} ${className}`}
        >
            <span className={`flex-shrink-0 w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold ${styles.iconBg}`}>
                {styles.icon}
            </span>
            <div className="flex-1 min-w-0">
                {title && (
                    <p className="font-semibold text-sm mb-0.5 font-[Syne]">{title}</p>
                )}
                {children && (
                    <p className="text-sm opacity-80 leading-relaxed">{children}</p>
                )}
            </div>
            {dismissible && (
                <button
                    onClick={() => setVisible(false)}
                    className="flex-shrink-0 opacity-50 hover:opacity-100 transition-opacity text-sm leading-none mt-0.5"
                    aria-label="Dismiss"
                >
                    ✕
                </button>
            )}
        </div>
    );
}