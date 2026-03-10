import React from 'react';

export default function SectionLabel({ children, className = "" }) {
    return (
        <div className={`flex items-center gap-4 mb-8 ${className}`}>
            <div className="h-px bg-border-strong flex-1" />
            <span className="text-label text-text-muted select-none uppercase tracking-widest">{children}</span>
            <div className="h-px bg-border-strong flex-[3]" />
        </div>
    );
}
