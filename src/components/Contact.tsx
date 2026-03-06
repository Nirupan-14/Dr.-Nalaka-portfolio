'use client'

import { portfolioData } from '@/data/portfolio'
import { CardWithBorder } from './ui/CardWithBorder'
import { SectionHeading } from './ui/SectionHeading'
import { TagChip } from './ui/TagChip'
import { motion } from 'framer-motion'
import { Mail, MapPin, Globe } from 'lucide-react'

export function Contact() {
    return (
        <section id="contact" className="py-24 bg-surface transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading>Get in Touch</SectionHeading>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">

                    {/* Left Card - Contact Details */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <CardWithBorder className="h-full p-8">
                            <h3 className="font-display text-2xl font-bold mb-8">Contact Information</h3>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="bg-brand-blue/10 p-3 rounded-full text-brand-blue shrink-0">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <span className="block font-mono text-xs text-foreground/60 uppercase tracking-widest mb-1">Email</span>
                                        <a href={`mailto:${portfolioData.person.email}`} className="font-body text-lg font-medium text-brand-gold hover:underline transition-all">
                                            {portfolioData.person.email}
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="bg-brand-blue/10 p-3 rounded-full text-brand-blue shrink-0">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <span className="block font-mono text-xs text-foreground/60 uppercase tracking-widest mb-1">Institution</span>
                                        <span className="font-body text-base font-medium text-foreground/90 leading-snug block">
                                            {portfolioData.person.department}<br />
                                            {portfolioData.person.faculty}<br />
                                            {portfolioData.person.university}, {portfolioData.person.country}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="bg-brand-blue/10 p-3 rounded-full text-brand-blue shrink-0">
                                        <Globe size={24} />
                                    </div>
                                    <div>
                                        <span className="block font-mono text-xs text-foreground/60 uppercase tracking-widest mb-2">International Collaborations</span>
                                        <div className="flex flex-wrap gap-2">
                                            {portfolioData.person.international.map(country => (
                                                <span key={country} className="font-mono text-xs bg-brand-gold/10 text-brand-gold border border-brand-gold/20 rounded-full px-3 py-1">
                                                    {country}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardWithBorder>
                    </motion.div>

                    {/* Right Card - Research Interests */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <CardWithBorder className="h-full p-8 flex flex-col">
                            <h3 className="font-display text-2xl font-bold mb-8">Research Interests</h3>

                            <div className="flex flex-wrap gap-2 mb-8">
                                {portfolioData.research_interests.map(interest => (
                                    <TagChip key={interest} className="bg-brand-blue/10 text-brand-blue border-brand-blue/20 hover:bg-brand-blue hover:text-white cursor-default">
                                        {interest}
                                    </TagChip>
                                ))}
                            </div>

                            <div className="mt-auto border-l-4 border-brand-gold bg-brand-gold/5 rounded-r-lg p-5">
                                <p className="font-body italic text-sm text-foreground/80 leading-relaxed">
                                    "Open to international research collaborations, joint publications, and postgraduate supervision. Feel free to reach out via email to discuss potential academic partnerships."
                                </p>
                            </div>
                        </CardWithBorder>
                    </motion.div>

                </div>
            </div>
        </section>
    )
}
