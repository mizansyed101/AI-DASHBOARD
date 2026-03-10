import React from 'react';
import { motion } from 'framer-motion';

export default function ScoreDisplay({ score, max = 10, rationale }) {
    // Color logic based on score out of max
    const percentage = (score / max) * 100;
    let colorClass = "text-semantic-neutral border-semantic-neutral";
    let bgClass = "bg-semantic-neutral/10";

    if (percentage >= 80) {
        colorClass = "text-semantic-positive border-semantic-positive";
        bgClass = "bg-semantic-positive/10";
    } else if (percentage >= 50) {
        colorClass = "text-semantic-warning border-semantic-warning";
        bgClass = "bg-semantic-warning/10";
    } else {
        colorClass = "text-semantic-negative border-semantic-negative";
        bgClass = "bg-semantic-negative/10";
    }

    return (
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 p-6 bg-bg-surface border border-border-subtle rounded shadow-md">
            <motion.div
                initial={{ scale: 1 }}
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 0.4, type: "spring", stiffness: 300 }}
                className={`flex-shrink-0 w-24 h-24 rounded-full border-4 flex items-center justify-center ${bgClass} ${colorClass}`}
            >
                <span className="display-font text-5xl leading-none pt-2 flex items-baseline justify-center">
                    {score}<span className="text-text-muted text-2xl opacity-60 ml-0.5 font-sans">/{max}</span>
                </span>
            </motion.div>
            <div className="text-center sm:text-left">
                <h4 className="text-h3 text-text-primary mb-2 display-font tracking-tight">Overall Document Assessment</h4>
                <p className="text-text-secondary text-sm leading-relaxed max-w-xl">{rationale}</p>
            </div>
        </div>
    );
}
