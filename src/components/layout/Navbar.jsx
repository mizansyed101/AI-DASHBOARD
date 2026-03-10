import React from 'react';
import { FileBarChart2 } from 'lucide-react';

export default function Navbar() {
    return (
        <header className="fixed top-0 left-0 right-0 h-16 bg-bg-surface/80 backdrop-blur-md border-b border-border-default z-40 flex items-center justify-between px-6 md:hidden">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-bg-base flex items-center justify-center border border-border-strong shadow-sm">
                    <FileBarChart2 size={18} className="text-accent-primary" />
                </div>
                <span className="display-font text-xl tracking-tight text-text-primary">AI Report</span>
            </div>
        </header>
    );
}
