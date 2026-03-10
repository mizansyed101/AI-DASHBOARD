import React from 'react';
import { motion } from 'framer-motion';
import SectionLabel from '../ui/SectionLabel';
import ScoreDisplay from '../ui/ScoreDisplay';

export default function VerdictSection({ verdict, overallScore }) {
    const fadeUp = {
        hidden: { opacity: 0, y: 28, filter: 'blur(4px)' },
        visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
    };

    const stagger = {
        hidden: {},
        visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
    };

    const recColors = {
        'strong-positive': 'text-semantic-positive bg-semantic-positive/10 border-semantic-positive/30',
        'positive': 'text-semantic-positive bg-semantic-positive/5 border-semantic-positive/20',
        'neutral': 'text-semantic-neutral bg-semantic-neutral/10 border-semantic-neutral/30',
        'negative': 'text-semantic-warning bg-semantic-warning/10 border-semantic-warning/30',
        'strong-negative': 'text-semantic-negative bg-semantic-negative/10 border-semantic-negative/30',
    };

    return (
        <motion.section
            id="verdict"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="py-16 md:py-24 border-t border-border-default mb-16"
        >
            <SectionLabel>Final Verdict & Takeaways</SectionLabel>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="col-span-1 lg:col-span-7">
                    <ScoreDisplay score={overallScore.value} rationale={overallScore.rationale} max={10} />

                    <div className="mt-12 bg-bg-surface border border-border-strong p-8 rounded shadow-sm">
                        <div className="flex items-center gap-4 mb-6">
                            <h3 className="text-xl font-medium text-text-primary">AI Conclusion</h3>
                            <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${recColors[verdict.recommendation]}`}>
                                {verdict.recommendation.replace('-', ' ')}
                            </div>
                        </div>
                        <p className="text-text-secondary text-lg leading-relaxed mb-6">
                            {verdict.summary}
                        </p>
                    </div>
                </div>

                <motion.div
                    className="col-span-1 lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:flex lg:flex-col lg:gap-8"
                    variants={stagger}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    <motion.div variants={fadeUp} className="bg-bg-elevated border border-border-subtle p-6 rounded">
                        <h4 className="text-semantic-positive font-mono uppercase tracking-widest text-xs mb-4 font-bold">Top Positives</h4>
                        <ul className="space-y-3">
                            {verdict.topReasons.map((r, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                                    <span className="text-semantic-positive mt-0.5.5">✓</span> <span>{r}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div variants={fadeUp} className="bg-bg-elevated border border-border-subtle p-6 rounded">
                        <h4 className="text-semantic-negative font-mono uppercase tracking-widest text-xs mb-4 font-bold">Key Concerns</h4>
                        <ul className="space-y-3">
                            {verdict.topConcerns.map((r, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                                    <span className="text-semantic-negative mt-0.5">✕</span> <span>{r}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {verdict.conditions?.length > 0 && (
                        <motion.div variants={fadeUp} className="bg-bg-surface border border-border-strong p-6 rounded sm:col-span-2 lg:col-span-1">
                            <h4 className="text-accent-primary font-mono uppercase tracking-widest text-xs mb-4 font-bold">Required Actions</h4>
                            <ul className="space-y-3">
                                {verdict.conditions.map((r, i) => (
                                    <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                                        <span className="text-accent-primary mt-0.5">→</span> <span>{r}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    )}
                </motion.div>
            </div>
        </motion.section>
    );
}
