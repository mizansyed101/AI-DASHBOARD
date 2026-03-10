import React from 'react';
import { ResponsiveContainer } from 'recharts';

export default function ChartWrapper({ title, sourceNote, children, height = 300 }) {
    return (
        <div className="bg-bg-surface border border-border-subtle rounded p-5 shadow-sm flex flex-col w-full h-full min-h-[350px]">
            {title && <h3 className="text-h3 text-text-primary mb-6 display-font tracking-tight">{title}</h3>}
            <div className="w-full flex-1" style={{ minHeight: height }}>
                <ResponsiveContainer width="100%" height="100%">
                    {children}
                </ResponsiveContainer>
            </div>
            {sourceNote && (
                <div className="mt-6 pt-4 border-t border-border-default text-xs text-text-muted font-mono truncate">
                    {sourceNote}
                </div>
            )}
        </div>
    );
}
