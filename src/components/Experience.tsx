'use client'

import { portfolioData } from '@/data/portfolio'
import { SectionHeading } from './ui/SectionHeading'
import { motion } from 'framer-motion'

export function Experience() {
    return (
        <section id="experience" className="py-24 bg-surface-2 transition-colors duration-300">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading>Academic & Professional Journey</SectionHeading>

                <div className="relative ml-6 mt-12">
                    {/* Left accent line */}
                    <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-brand-blue/30" />

                    {portfolioData.experience.map((entry, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                            className="relative pl-8 mb-10 last:mb-0 group"
                        >
                            {/* Dot marker */}
                            <div className="absolute left-[-5px] top-1.5 w-3 h-3 rounded-full bg-brand-gold border-2 border-brand-blue shadow-[0_0_10px_rgba(79,163,227,0.5)] group-hover:scale-125 transition-transform duration-300" />

                            <div className="font-mono text-sm text-brand-blue mb-1 tracking-wide">
                                {entry.period}
                            </div>

                            <h3 className="font-body font-bold text-xl text-foreground mb-1">
                                {entry.role}
                            </h3>

                            <div className="text-brand-gold font-medium text-sm mb-3">
                                {entry.organisation}
                            </div>

                            <p className="font-body text-foreground/75 leading-relaxed text-sm">
                                {entry.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
