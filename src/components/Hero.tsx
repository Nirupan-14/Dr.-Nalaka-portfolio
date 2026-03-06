'use client'

import { portfolioData } from '@/data/portfolio'
import { StatCounter } from './StatCounter'
import { TagChip } from './ui/TagChip'
import { CardWithBorder } from './ui/CardWithBorder'
import { motion } from 'framer-motion'
import { Mail, GraduationCap, Globe } from 'lucide-react'

export function Hero() {
    const [firstName, lastName] = portfolioData.person.name.split(' ')

    return (
        <section id="home" className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
            {/* Background Orbs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-blue rounded-full blur-3xl opacity-20 -z-10 mix-blend-screen" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-gold rounded-full blur-3xl opacity-20 -z-10 mix-blend-screen" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Left Column */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="font-mono text-brand-blue text-sm uppercase tracking-widest mb-4">
                            {portfolioData.person.university}
                        </div>

                        <h1 className="font-display text-5xl xl:text-7xl font-bold mb-4 leading-tight">
                            {firstName} <span className="italic text-brand-gold">{lastName}</span>
                        </h1>

                        <h2 className="text-brand-gold font-semibold text-xl mb-6">
                            {portfolioData.person.title}
                        </h2>

                        <p className="font-body text-base md:text-lg text-foreground/80 leading-relaxed mb-10 max-w-xl">
                            {portfolioData.person.bio_short}
                        </p>

                        <div className="flex flex-row gap-4 mb-10">
                            <StatCounter end={portfolioData.person.experience_years} suffix="+" label="Years Experience" delay={0.1} />
                            <StatCounter end={portfolioData.person.publication_count} suffix="+" label="Publications" delay={0.2} />
                            <StatCounter end={portfolioData.person.qualification_count} label="Qualifications" delay={0.3} />
                        </div>

                        <div className="flex flex-wrap gap-4">
                            <a
                                href="#publications"
                                className="bg-brand-gold hover:bg-brand-gold-light text-[#0a0e1a] font-semibold rounded-xl px-6 py-3 transition-colors duration-300"
                            >
                                View Research →
                            </a>
                            <a
                                href="#contact"
                                className="border-2 border-brand-gold text-brand-gold hover:bg-brand-gold/10 font-semibold rounded-xl px-6 py-3 transition-colors duration-300"
                            >
                                Get in Touch
                            </a>
                        </div>
                    </motion.div>

                    {/* Right Column - Profile Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex justify-center lg:justify-end"
                    >
                        <CardWithBorder className="w-full max-w-md p-8 shadow-xl">
                            <div className="flex flex-col items-center text-center">
                                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-brand-blue to-brand-gold flex items-center justify-center mb-6 shadow-lg">
                                    <span className="font-display text-3xl text-white font-bold">
                                        {portfolioData.person.initials}
                                    </span>
                                </div>

                                <h3 className="font-display text-2xl font-bold mb-1">{portfolioData.person.name}</h3>
                                <p className="text-brand-gold font-medium text-sm mb-8">{portfolioData.person.title}</p>

                                <div className="w-full space-y-4 mb-8">
                                    <div className="flex items-start gap-3 text-left">
                                        <GraduationCap className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                                        <div>
                                            <span className="block text-xs font-mono text-foreground/60 uppercase">Institution</span>
                                            <span className="text-sm font-medium">{portfolioData.person.university}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3 text-left">
                                        <Mail className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                                        <div>
                                            <span className="block text-xs font-mono text-foreground/60 uppercase">Email</span>
                                            <a href={`mailto:${portfolioData.person.email}`} className="text-sm font-medium text-brand-gold hover:underline">
                                                {portfolioData.person.email}
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3 text-left">
                                        <Globe className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                                        <div>
                                            <span className="block text-xs font-mono text-foreground/60 uppercase">International</span>
                                            <span className="text-sm font-medium leading-tight">
                                                {portfolioData.person.international.join(', ')}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="w-full pt-6 border-t border-foreground/10">
                                    <span className="block text-xs font-mono text-foreground/60 uppercase mb-3 text-left">Expertise</span>
                                    <div className="flex flex-wrap gap-2 justify-center">
                                        {portfolioData.person.expertise_tags.slice(0, 5).map(tag => (
                                            <TagChip key={tag} className="bg-brand-blue/10 text-brand-blue border-brand-blue/20">
                                                {tag}
                                            </TagChip>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </CardWithBorder>
                    </motion.div>

                </div>
            </div>
        </section>
    )
}
