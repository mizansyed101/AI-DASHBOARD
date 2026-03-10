import React from 'react';
import { motion } from 'framer-motion';
import KpiCard from '../ui/KpiCard';
import SectionLabel from '../ui/SectionLabel';

export default function HeroSection({ meta, kpis }) {
    const fadeUp = {
        hidden: { opacity: 0, y: 28, filter: 'blur(4px)' },
        visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
    };

    const stagger = {
        hidden: {},
        visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
    };

    return (
        <motion.section
            id="hero"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="py-16 md:py-24"
        >
            <SectionLabel>Executive Summary</SectionLabel>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 lg:gap-16">
                <div className="col-span-1 xl:col-span-8">
                    <div className="flex flex-wrap items-center gap-3 mb-8">
                        <span className="px-3 py-1.5 bg-bg-surface border border-border-strong rounded text-[11px] text-text-muted font-mono uppercase tracking-widest leading-none shadow-sm">{meta.documentType}</span>
                        <span className="px-3 py-1.5 bg-bg-surface border border-border-strong rounded text-[11px] text-text-muted font-mono uppercase tracking-widest leading-none shadow-sm">{meta.industry}</span>
                        <span className="text-sm text-text-disabled ml-2">{meta.date}</span>
                    </div>

                    <h1 className="text-h1 text-text-primary display-font tracking-tight mb-8 leading-[1.05] max-w-4xl">
                        {meta.title}
                    </h1>

                    <div className="max-w-3xl">
                        <p className="text-xl text-text-secondary leading-relaxed mb-10 md:text-2xl font-light">
                            {meta.tldr}
                        </p>
                    </div>

                    {meta.keyQuote && (
                        <div className="border-l-[3px] border-accent-primary bg-accent-primary/5 pl-6 py-4 pr-6 mb-10 max-w-3xl rounded-r shadow-sm border-y border-r border-y-border-subtle border-r-border-subtle">
                            <p className="text-text-primary text-lg md:text-xl font-medium leading-relaxed mb-3 font-serif opacity-90">
                                "{meta.keyQuote.text}"
                            </p>
                            <span className="block text-xs text-text-muted font-mono uppercase tracking-wider">— Reference: {meta.keyQuote.location}</span>
                        </div>
                    )}
                </div>

                <div className="col-span-1 xl:col-span-4 mt-8 xl:mt-0">
                    <motion.div
                        variants={stagger}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-5"
                    >
                        {kpis.map(kpi => (
                            <motion.div key={kpi.id} variants={fadeUp}>
                                <KpiCard {...kpi} />
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
}
