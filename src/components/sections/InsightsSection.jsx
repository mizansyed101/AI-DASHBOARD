import React from 'react';
import { motion } from 'framer-motion';
import SectionLabel from '../ui/SectionLabel';
import InfoTooltip from '../ui/InfoTooltip';

export default function InsightsSection({ insights, hiddenSignals }) {
    const fadeUp = {
        hidden: { opacity: 0, y: 28, filter: 'blur(4px)' },
        visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
    };

    const stagger = {
        hidden: {},
        visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
    };

    return (
        <motion.section
            id="insights"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="py-16 md:py-24 border-t border-border-default"
        >
            <SectionLabel>Core Insights & Hidden Signals</SectionLabel>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
                <div className="lg:col-span-3">
                    <h2 className="text-h2 text-text-primary display-font tracking-tight mb-8">Primary Findings</h2>
                    <motion.div
                        variants={stagger}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="flex flex-col gap-6"
                    >
                        {insights.map(insight => (
                            <motion.div
                                key={insight.id}
                                variants={fadeUp}
                                className="bg-bg-surface border border-border-strong rounded p-6 shadow-sm hover:border-text-muted transition-colors relative overflow-hidden"
                            >
                                {insight.importance === 'critical' && (
                                    <div className="absolute top-0 left-0 right-0 h-1 bg-semantic-negative" />
                                )}

                                <h3 className="text-xl text-text-primary font-medium mb-3 pr-8">{insight.title}</h3>
                                <p className="text-text-secondary leading-relaxed mb-5">{insight.body}</p>
                                <div className="flex items-center justify-between text-xs font-mono">
                                    <span className="text-text-muted px-2 py-1 bg-bg-elevated rounded border border-border-subtle">{insight.source}</span>
                                    <div className="flex items-center gap-1.5 text-text-muted capitalize">
                                        Confidence: <span className="text-text-secondary">{insight.confidence}</span>
                                        <InfoTooltip content="AI confidence scoring based on language hedging and evidentiary support within the text." />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                <div className="lg:col-span-2">
                    <h2 className="text-h2 text-semantic-warning display-font tracking-tight mb-8 flex items-center gap-3">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><path d="M12 9v4" /><path d="M12 17h.01" /></svg>
                        Hidden Signals
                    </h2>
                    <motion.div
                        variants={stagger}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="flex flex-col gap-4"
                    >
                        {hiddenSignals.map(signal => (
                            <motion.div
                                key={signal.id}
                                variants={fadeUp}
                                className="bg-semantic-warning/5 border border-semantic-warning/20 p-5 rounded"
                            >
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="px-2 py-[2px] bg-semantic-warning/20 text-semantic-warning rounded text-[10px] uppercase tracking-widest font-bold">
                                        {signal.type}
                                    </span>
                                </div>
                                <h4 className="text-text-primary font-medium mb-2">{signal.title}</h4>
                                <p className="text-text-secondary text-sm leading-relaxed">{signal.body}</p>
                            </motion.div>
                        ))}
                        {hiddenSignals.length === 0 && (
                            <p className="text-text-muted italic text-sm">No significant contradictions or hidden signals detected in this document.</p>
                        )}
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
}
