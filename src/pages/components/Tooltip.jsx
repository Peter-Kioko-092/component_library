'use client';

import React, { useState, useRef, useEffect } from 'react';

const positionStyles = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
};

const arrowStyles = {
    top: 'top-full left-1/2 -translate-x-1/2 border-l-transparent border-r-transparent border-b-transparent border-t-[var(--surface)]',
    bottom: 'bottom-full left-1/2 -translate-x-1/2 border-l-transparent border-r-transparent border-t-transparent border-b-[var(--surface)]',
    left: 'left-full top-1/2 -translate-y-1/2 border-t-transparent border-b-transparent border-r-transparent border-l-[var(--surface)]',
    right: 'right-full top-1/2 -translate-y-1/2 border-t-transparent border-b-transparent border-l-transparent border-r-[var(--surface)]',
};

export default function Tooltip({
    children,
    content,
    position = 'top',
    delay = 150,
    className = '',
}) {
    const [visible, setVisible] = useState(false);
    const timerRef = useRef(null);

    const show = () => {
        timerRef.current = setTimeout(() => setVisible(true), delay);
    };
    const hide = () => {
        clearTimeout(timerRef.current);
        setVisible(false);
    };

    useEffect(() => () => clearTimeout(timerRef.current), []);

    return (
        <span
            className={`relative inline-flex ${className}`}
            onMouseEnter={show}
            onMouseLeave={hide}
            onFocus={show}
            onBlur={hide}
        >
            {children}
            {visible && content && (
                <span
                    role="tooltip"
                    className={`absolute z-50 whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium
            bg-[var(--surface)] border border-[var(--border)] text-[var(--text-primary)]
            shadow-xl shadow-black/40 pointer-events-none
            ${positionStyles[position] || positionStyles.top}`}
                    style={{ animation: 'tooltipIn 0.12s ease-out' }}
                >
                    {content}
                    <span
                        className={`absolute w-0 h-0 border-4 ${arrowStyles[position] || arrowStyles.top}`}
                    />
                </span>
            )}
            <style>{`
        @keyframes tooltipIn {
          from { opacity: 0; transform: scale(0.9) translate(var(--tw-translate-x), var(--tw-translate-y)); }
          to   { opacity: 1; transform: scale(1) translate(var(--tw-translate-x), var(--tw-translate-y)); }
        }
      `}</style>
        </span>
    );
}