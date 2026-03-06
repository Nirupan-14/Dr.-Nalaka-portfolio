import React from 'react'

export function CardWithBorder({ children, className = '' }: { children: React.ReactNode; className?: string }) {
    return (
        <div className={`relative overflow-hidden rounded-xl bg-card transition-colors duration-300 ${className}`}>
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-brand-blue to-brand-gold" />
            {children}
        </div>
    )
}
