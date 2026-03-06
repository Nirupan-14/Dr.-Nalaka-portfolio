'use client'

import React from 'react'
import CountUp from 'react-countup'
import { motion } from 'framer-motion'
import { CardWithBorder } from './ui/CardWithBorder'

interface StatCounterProps {
    end: number
    suffix?: string
    label: string
    delay?: number
}

export function StatCounter({ end, suffix = '', label, delay = 0 }: StatCounterProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            className="flex-1"
        >
            <CardWithBorder className="p-4 text-center">
                <div className="font-display text-4xl text-brand-gold mb-1">
                    <CountUp end={end} duration={2.5} suffix={suffix} enableScrollSpy scrollSpyOnce />
                </div>
                <div className="font-mono text-xs text-foreground/60 uppercase tracking-wide">
                    {label}
                </div>
            </CardWithBorder>
        </motion.div>
    )
}
