import React from 'react';

export default function Badge({ children, variant = "neutral", className = "" }) {
    const variants = {
        positive: "bg-semantic-positive/10 text-semantic-positive border-semantic-positive/20",
        negative: "bg-semantic-negative/10 text-semantic-negative border-semantic-negative/20",
        warning: "bg-semantic-warning/10 text-semantic-warning border-semantic-warning/20",
        neutral: "bg-semantic-neutral/10 text-semantic-neutral border-semantic-neutral/20",
    };

    return (
        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${variants[variant]} ${className}`}>
            {children}
        </span>
    );
}
