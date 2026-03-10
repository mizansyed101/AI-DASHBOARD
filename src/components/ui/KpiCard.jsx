import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import InfoTooltip from './InfoTooltip';

export default function KpiCard({ id, label, value, unit, delta, deltaDirection, tooltip }) {
    // Extract number from value if possible for animation
    const numericValue = parseFloat(String(value).replace(/[^0-9.-]+/g, ""));
    const isNumeric = !isNaN(numericValue) && String(value).match(/[0-9]/);

    // Framer Motion counter
    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, { stiffness: 50, damping: 20 });

    // Custom transform to format back to string with suffix/prefix if needed
    const displayValue = useTransform(springValue, (latest) => {
        if (!isNumeric) return value;

        // Quick formatter (could use numeral.js here)
        let formatted = latest.toFixed(latest % 1 !== 0 ? 1 : 0);

        // Re-inject original non-numeric parts if simple (like "$", "%")
        const valString = String(value);
        if (valString.includes('$')) return `$${formatted}`;
        if (valString.includes('%')) return `${formatted}%`;
        return formatted;
    });

    useEffect(() => {
        if (isNumeric) {
            motionValue.set(numericValue);
        }
    }, [numericValue, isNumeric, motionValue]);

    const deltaColors = {
        up: "text-semantic-positive",
        down: "text-semantic-negative",
        flat: "text-text-muted"
    };

    const deltaIcons = {
        up: "↑",
        down: "↓",
        flat: "→"
    };

    return (
        <motion.div
            className="bg-bg-surface border border-border-subtle rounded flex flex-col p-5 shadow-sm relative overflow-hidden"
            whileHover={{ y: -4, boxShadow: '0 10px 30px rgba(0,0,0,0.5)', borderColor: 'rgba(71, 191, 255, 0.3)' }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
        >
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-small text-text-secondary uppercase tracking-widest flex items-center">
                    {label}
                    {tooltip && <InfoTooltip {...tooltip} />}
                </h3>
            </div>

            <div className="flex items-baseline gap-2 mt-auto">
                {isNumeric ? (
                    <motion.div className="text-h2 text-text-primary display-font tabular-nums tracking-tight">
                        {displayValue}
                    </motion.div>
                ) : (
                    <div className="text-h2 text-text-primary display-font tracking-tight">{value}</div>
                )}

                {unit && <span className="text-text-muted text-body">{unit}</span>}
            </div>

            {delta && (
                <div className={`mt-2 text-sm font-mono flex items-center gap-1 ${deltaColors[deltaDirection] || deltaColors.flat}`}>
                    <span>{deltaIcons[deltaDirection] || deltaIcons.flat}</span>
                    <span>{delta}</span>
                </div>
            )}
        </motion.div>
    );
}
