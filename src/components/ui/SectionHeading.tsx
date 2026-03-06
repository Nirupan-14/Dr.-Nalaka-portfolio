import React from 'react'

export function SectionHeading({ children, className = '' }: { children: React.ReactNode; className?: string }) {
    return (
        <div className={`mb-12 ${className}`}>
            <h2 className="font-display text-4xl font-bold mb-4">{children}</h2>
            <div className="h-[3px] w-24 bg-brand-gold rounded-full" />
        </div>
    )
}
