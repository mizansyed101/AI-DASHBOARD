import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const steps = [
    { id: 1, label: "DOCUMENT CLASSIFICATION", desc: "Identifying domain, primary audience, and structure..." },
    { id: 2, label: "DEEP CONTENT EXTRACTION", desc: "Parsing core thesis, time series, hidden metrics..." },
    { id: 3, label: "HIDDEN SIGNALS ANALYSIS", desc: "Detecting contradictions, buried data, and phrasing patterns..." },
    { id: 4, label: "INSIGHT SYNTHESIS", desc: "Synthesizing executive summaries and key risks..." },
    { id: 5, label: "STRUCTURAL DECISIONS", desc: "Building optimal component architecture..." },
    { id: 6, label: "DASHBOARD READY", desc: "Initializing React components..." }
];

export default function AnalyzingState() {
    const [currentStepIndex, setCurrentStepIndex] = useState(0);

    useEffect(() => {
        // We simulate 6 steps over roughly 3 seconds
        if (currentStepIndex < steps.length - 1) {
            const timer = setTimeout(() => {
                setCurrentStepIndex(prev => prev + 1);
            }, 600 + Math.random() * 400); // 600-1000ms per step
            return () => clearTimeout(timer);
        }
    }, [currentStepIndex]);

    return (
        <div className="min-h-screen bg-bg-base flex flex-col items-center justify-center p-6 relative overflow-hidden">
            <div className="noise-bg" />

            <div className="max-w-xl w-full">
                <h2 className="text-h2 text-text-primary display-font tracking-tight mb-12 text-center uppercase">
                    Synthesizing Intelligence
                </h2>

                <div className="space-y-4 font-mono text-sm relative ml-4 md:ml-12">
                    <div className="absolute left-3.5 top-0 bottom-0 w-px bg-border-subtle" />
                    {steps.map((step, index) => {
                        const isActive = index === currentStepIndex;
                        const isPast = index < currentStepIndex;
                        const isFuture = index > currentStepIndex;

                        return (
                            <motion.div
                                key={step.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{
                                    opacity: isFuture ? 0.3 : 1,
                                    x: 0,
                                    color: isActive ? 'var(--accent-primary)' : isPast ? 'var(--text-secondary)' : 'var(--text-disabled)'
                                }}
                                className="flex gap-6 relative z-10"
                            >
                                <div className="flex-shrink-0 w-7 h-7 bg-bg-surface border border-border-strong rounded-full flex items-center justify-center mt-0.5 relative">
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeAnalyzingIndicator"
                                            className="absolute inset-0 bg-accent-primary/20 rounded-full"
                                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                        />
                                    )}
                                    {isPast ? (
                                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-text-secondary">
                                            <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    ) : (
                                        <span className="text-[10px] tabular-nums">{step.id}</span>
                                    )}
                                </div>
                                <div>
                                    <h4 className={`font-bold tracking-wider ${isActive ? 'text-text-primary drop-shadow-[0_0_8px_rgba(71,191,255,0.4)]' : ''}`}>
                                        {step.label}
                                    </h4>
                                    {isActive && (
                                        <motion.p
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            className="text-text-muted mt-1 !text-xs font-sans tracking-normal"
                                        >
                                            {step.desc}
                                        </motion.p>
                                    )}
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </div>
    );
}
