'use client';

import React, { useState } from 'react';

export default function Input({
    label,
    placeholder = '',
    type = 'text',
    size = 'md',
    variant = 'default',
    helperText,
    error,
    prefix,
    suffix,
    disabled = false,
    value,
    onChange,
    className = '',
    id,
}) {
    const [focused, setFocused] = useState(false);

    const inputId = id || `input-${Math.random().toString(36).slice(2, 9)}`;

    const sizeStyles = {
        sm: 'px-3 py-1.5 text-xs',
        md: 'px-4 py-2.5 text-sm',
        lg: 'px-4 py-3.5 text-base',
    };

    const variantStyles = {
        default: `bg-[var(--surface-2)] border ${error ? 'border-rose-500' : focused ? 'border-[var(--accent)]' : 'border-[var(--border)]'} text-[var(--text-primary)]`,
        filled: `bg-[var(--surface)] border-b-2 rounded-none ${error ? 'border-rose-500' : focused ? 'border-[var(--accent)]' : 'border-[var(--border)]'} text-[var(--text-primary)]`,
        ghost: `bg-transparent border ${error ? 'border-rose-500' : focused ? 'border-[var(--accent)]' : 'border-[var(--border)]'} text-[var(--text-primary)]`,
    };

    return (
        <div className={`flex flex-col gap-1.5 ${className}`}>
            {label && (
                <label
                    htmlFor={inputId}
                    className="text-xs font-medium text-[var(--text-secondary)] tracking-wide uppercase"
                >
                    {label}
                </label>
            )}
            <div className="relative flex items-center">
                {prefix && (
                    <span className="absolute left-3 text-[var(--text-muted)] text-sm select-none">
                        {prefix}
                    </span>
                )}
                <input
                    id={inputId}
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    disabled={disabled}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    className={`w-full rounded-lg transition-all duration-200 outline-none
            placeholder:text-[var(--text-muted)]
            ${variantStyles[variant] || variantStyles.default}
            ${sizeStyles[size] || sizeStyles.md}
            ${prefix ? 'pl-8' : ''}
            ${suffix ? 'pr-8' : ''}
            ${disabled ? 'opacity-40 cursor-not-allowed' : ''}
          `}
                />
                {suffix && (
                    <span className="absolute right-3 text-[var(--text-muted)] text-sm select-none">
                        {suffix}
                    </span>
                )}
            </div>
            {(helperText || error) && (
                <p className={`text-xs ${error ? 'text-rose-400' : 'text-[var(--text-muted)]'}`}>
                    {error || helperText}
                </p>
            )}
        </div>
    );
}