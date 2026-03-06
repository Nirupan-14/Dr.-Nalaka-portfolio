'use client'

import { portfolioData } from '@/data/portfolio'
import { CardWithBorder } from './ui/CardWithBorder'
import { SectionHeading } from './ui/SectionHeading'
import { motion } from 'framer-motion'

export function About() {
    return (
        <section id="about" className="py-24 bg-surface-2 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading>About Me</SectionHeading>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* Left Column - Bio */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        {portfolioData.person.bio_full.map((paragraph, index) => (
                            <p key={index} className="font-body text-base md:text-lg text-foreground/80 leading-relaxed mb-6 last:mb-0">
                                {paragraph}
                            </p>
                        ))}
                    </motion.div>

                    {/* Right Column - Credential Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-fit">
                        {portfolioData.credentials.map((cred, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <CardWithBorder className="h-full">
                                    <div className="p-6 h-full flex flex-col justify-center items-start text-left">
                                        <div className="text-3xl mb-4 bg-brand-blue/10 w-12 h-12 flex items-center justify-center rounded-full">
                                            {cred.icon}
                                        </div>
                                        <h3 className="font-display text-lg font-bold mb-2 leading-tight text-foreground">
                                            {cred.degree}
                                        </h3>
                                        <p className="font-body text-sm font-medium text-brand-gold">
                                            {cred.university}
                                        </p>
                                    </div>
                                </CardWithBorder>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    )
}
