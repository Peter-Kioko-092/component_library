import React from 'react';

const sizeStyles = {
    xs: 'w-6 h-6 text-[10px]',
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-14 h-14 text-lg',
    xl: 'w-20 h-20 text-2xl',
};

const statusStyles = {
    online: 'bg-emerald-400',
    offline: 'bg-[var(--text-muted)]',
    busy: 'bg-rose-500',
    away: 'bg-amber-400',
};

const colorStyles = [
    'bg-violet-600',
    'bg-sky-600',
    'bg-emerald-600',
    'bg-rose-600',
    'bg-amber-600',
    'bg-pink-600',
    'bg-indigo-600',
    'bg-teal-600',
];

function getInitials(name = '') {
    return name.trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
}

function getColorIndex(name = '') {
    const code = [...name].reduce((acc, c) => acc + c.charCodeAt(0), 0);
    return code % colorStyles.length;
}

export default function Avatar({
    src,
    name = '',
    size = 'md',
    status,
    shape = 'circle',
    className = '',
}) {
    const shapeClass = shape === 'square' ? 'rounded-xl' : 'rounded-full';
    const initials = getInitials(name);
    const bgColor = colorStyles[getColorIndex(name)];

    return (
        <div className={`relative inline-flex flex-shrink-0 ${sizeStyles[size] || sizeStyles.md} ${className}`}>
            {src ? (
                <img
                    src={src}
                    alt={name || 'avatar'}
                    className={`w-full h-full object-cover ${shapeClass} border-2 border-[var(--border)]`}
                />
            ) : (
                <div
                    className={`w-full h-full ${shapeClass} ${bgColor} flex items-center justify-center font-semibold text-white border-2 border-[var(--border)]`}
                    title={name}
                >
                    {initials || '?'}
                </div>
            )}
            {status && (
                <span
                    className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ${statusStyles[status] || statusStyles.offline} border-2 border-[var(--bg)]`}
                    title={status}
                />
            )}
        </div>
    );
}

export function AvatarGroup({ avatars = [], max = 4, size = 'md' }) {
    const visible = avatars.slice(0, max);
    const overflow = avatars.length - max;

    return (
        <div className="flex items-center -space-x-2">
            {visible.map((a, i) => (
                <Avatar key={i} {...a} size={size} className="ring-2 ring-[var(--bg)]" />
            ))}
            {overflow > 0 && (
                <div
                    className={`${sizeStyles[size]} rounded-full bg-[var(--surface-2)] border-2 border-[var(--bg)] flex items-center justify-center text-[var(--text-secondary)] font-medium ring-2 ring-[var(--bg)]`}
                >
                    <span className="text-[10px]">+{overflow}</span>
                </div>
            )}
        </div>
    );
}