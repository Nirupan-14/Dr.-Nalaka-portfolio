import React from 'react'

export function TagChip({ children, className = '' }: { children: React.ReactNode; className?: string }) {
    return (
        <span className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs transition-colors duration-300 ${className}`}>
            {children}
        </span>
    )
}
