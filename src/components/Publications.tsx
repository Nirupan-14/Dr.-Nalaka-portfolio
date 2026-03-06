'use client'

import { useState } from 'react'
import { portfolioData } from '@/data/portfolio'
import { CardWithBorder } from './ui/CardWithBorder'
import { SectionHeading } from './ui/SectionHeading'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, Download, ChevronRight } from 'lucide-react'

// Define exactly what properties are available on our papers
type BasePaperType = {
    id: number;
    title: string;
    journal: string;
    year: string;
    tags: string[];
    abstract: string;
    views: number;
    has_download: boolean;
    link: string;
};

type OwnPaperType = BasePaperType & {
    quote: string | null;
}

type GuidedPaperType = BasePaperType & {
    level: string;
}

export function Publications() {
    const [activeTab, setActiveTab] = useState<'own' | 'guided'>('own')

    // Explicitly type the arrays based on the available data structure in our JSON
    const ownPapers = portfolioData.own_papers as OwnPaperType[]
    const guidedPapers = portfolioData.guided_papers as GuidedPaperType[]

    return (
        <section id="publications" className="py-24 bg-surface transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading>Research Publications</SectionHeading>

                <motion.p
                    className="font-body text-base md:text-lg text-foreground/80 leading-relaxed mb-10 max-w-3xl"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    A record of academic research spanning AI, HCI, environmental systems, IT governance, and emerging technologies — published in international journals and presented at conferences.
                </motion.p>

                {/* Tab Controls */}
                <div className="flex flex-wrap gap-4 mb-10 border-b border-foreground/10 pb-0 w-full overflow-x-auto custom-scrollbar">
                    <button
                        onClick={() => setActiveTab('own')}
                        className={`pb-4 px-2 font-body text-sm md:text-base whitespace-nowrap transition-colors duration-300 relative ${activeTab === 'own'
                                ? 'text-brand-gold font-semibold'
                                : 'text-foreground/60 hover:text-brand-gold'
                            }`}
                    >
                        Own Research Papers
                        <span className="ml-2 inline-flex items-center justify-center bg-brand-gold text-[#0a0e1a] font-mono text-xs font-bold w-6 h-5 rounded-full">
                            {ownPapers.length}
                        </span>
                        {activeTab === 'own' && (
                            <motion.div layoutId="activeTabUnderline" className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-gold" />
                        )}
                    </button>

                    <button
                        onClick={() => setActiveTab('guided')}
                        className={`pb-4 px-2 font-body text-sm md:text-base whitespace-nowrap transition-colors duration-300 relative ${activeTab === 'guided'
                                ? 'text-brand-gold font-semibold'
                                : 'text-foreground/60 hover:text-brand-gold'
                            }`}
                    >
                        Guided Research Papers
                        <span className="ml-2 inline-flex items-center justify-center bg-brand-gold text-[#0a0e1a] font-mono text-xs font-bold w-6 h-5 rounded-full">
                            {guidedPapers.length}
                        </span>
                        {activeTab === 'guided' && (
                            <motion.div layoutId="activeTabUnderline" className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-gold" />
                        )}
                    </button>
                </div>

                {/* Tab Panels */}
                <AnimatePresence mode="wait">
                    {activeTab === 'own' && (
                        <motion.div
                            key="own"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            className="grid grid-cols-1 md:grid-cols-2 gap-6"
                        >
                            {ownPapers.map((paper) => (
                                <CardWithBorder key={paper.id} className="h-full flex flex-col p-6 hover:-translate-y-1 transition-transform duration-300 hover:shadow-lg">
                                    <div className="flex justify-between items-start mb-4">
                                        <span className="font-mono text-xs text-brand-gold uppercase tracking-widest leading-normal">
                                            {paper.journal}
                                        </span>
                                        <span className="font-mono text-sm font-semibold text-brand-blue bg-brand-blue/10 px-2 py-0.5 rounded shrink-0 ml-4">
                                            {paper.year}
                                        </span>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {paper.tags.map(tag => (
                                            <span key={tag} className="font-mono text-[10px] md:text-xs bg-brand-blue/10 text-brand-blue border border-brand-blue/20 rounded-full px-2 py-0.5">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <h3 className="font-display text-xl font-bold leading-snug mb-3">
                                        {paper.title}
                                    </h3>

                                    <p className="font-body text-sm text-foreground/70 line-clamp-3 mb-4 flex-grow">
                                        {paper.abstract}
                                    </p>

                                    {paper.quote && (
                                        <blockquote className="border-l-2 border-brand-gold pl-3 py-1 italic text-sm text-foreground/60 my-4 bg-brand-gold/5 rounded-r">
                                            "{paper.quote}"
                                        </blockquote>
                                    )}

                                    <div className="flex items-center justify-between pt-4 mt-auto border-t border-foreground/5">
                                        <div className="flex items-center gap-1.5 font-mono text-xs text-foreground/50">
                                            <Eye size={14} />
                                            <span>{paper.views} views</span>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            {paper.has_download && (
                                                <a href={paper.link} className="flex items-center gap-1.5 font-body text-xs font-semibold px-3 py-1.5 rounded outline outline-1 outline-border hover:bg-foreground/5 transition-colors duration-300">
                                                    <Download size={14} />
                                                    <span>PDF</span>
                                                </a>
                                            )}
                                            <a href={paper.link} className="group flex items-center gap-1 font-body text-sm font-semibold text-brand-gold transition-colors duration-300">
                                                <span>Read</span>
                                                <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                                            </a>
                                        </div>
                                    </div>
                                </CardWithBorder>
                            ))}
                        </motion.div>
                    )}

                    {activeTab === 'guided' && (
                        <motion.div
                            key="guided"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            className="grid grid-cols-1 md:grid-cols-2 gap-6"
                        >
                            {guidedPapers.map((paper) => (
                                <CardWithBorder key={paper.id} className="h-full flex flex-col p-6 hover:-translate-y-1 transition-transform duration-300 hover:shadow-lg">
                                    <div className="flex justify-between items-start mb-4">
                                        <span className="font-mono text-xs text-brand-gold uppercase tracking-widest leading-normal">
                                            {paper.journal}
                                        </span>
                                        <span className="font-mono text-sm font-semibold text-brand-blue bg-brand-blue/10 px-2 py-0.5 rounded shrink-0 ml-4">
                                            {paper.year}
                                        </span>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {paper.tags.map(tag => (
                                            <span key={tag} className="font-mono text-[10px] md:text-xs bg-brand-blue/10 text-brand-blue border border-brand-blue/20 rounded-full px-2 py-0.5">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <h3 className="font-display text-xl font-bold leading-snug mb-3">
                                        {paper.title}
                                    </h3>

                                    <p className="font-body text-sm text-foreground/70 line-clamp-3 mb-4 flex-grow">
                                        {paper.abstract}
                                    </p>

                                    {paper.level && (
                                        <div className="mb-4">
                                            <span className="inline-block font-mono text-xs font-semibold px-2 py-1 rounded bg-foreground/5 text-foreground/70">
                                                {paper.level}
                                            </span>
                                        </div>
                                    )}

                                    <div className="flex items-center justify-between pt-4 mt-auto border-t border-foreground/5">
                                        <div className="flex items-center gap-1.5 font-mono text-xs text-foreground/50">
                                            <Eye size={14} />
                                            <span>{paper.views} views</span>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            {paper.has_download && (
                                                <a href={paper.link} className="flex items-center gap-1.5 font-body text-xs font-semibold px-3 py-1.5 rounded outline outline-1 outline-border hover:bg-foreground/5 transition-colors duration-300">
                                                    <Download size={14} />
                                                    <span>PDF</span>
                                                </a>
                                            )}
                                            <a href={paper.link} className="group flex items-center gap-1 font-body text-sm font-semibold text-brand-gold transition-colors duration-300">
                                                <span>Details</span>
                                                <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                                            </a>
                                        </div>
                                    </div>
                                </CardWithBorder>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>

            </div>
        </section>
    )
}
