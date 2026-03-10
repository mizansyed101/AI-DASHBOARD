import React, { useState } from 'react';
import { useFloating, autoUpdate, offset, flip, shift, useHover, useFocus, useDismiss, useRole, useInteractions, FloatingPortal } from '@floating-ui/react';
import { Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function InfoTooltip({ content, whyItMatters, source, confidence }) {
    const [isOpen, setIsOpen] = useState(false);

    const { refs, floatingStyles, context } = useFloating({
        open: isOpen,
        onOpenChange: setIsOpen,
        placement: 'top',
        whileElementsMounted: autoUpdate,
        middleware: [offset(8), flip(), shift()],
    });

    const hover = useHover(context, { move: false, delay: { open: 150, close: 0 } });
    const focus = useFocus(context);
    const dismiss = useDismiss(context);
    const role = useRole(context, { role: 'tooltip' });

    const { getReferenceProps, getFloatingProps } = useInteractions([hover, focus, dismiss, role]);

    const confidenceColors = {
        High: "bg-semantic-positive",
        Medium: "bg-semantic-warning",
        Low: "bg-semantic-negative"
    };

    return (
        <>
            <button
                ref={refs.setReference}
                {...getReferenceProps()}
                className="inline-flex items-center text-text-muted hover:text-accent-primary transition-colors ml-1.5 align-middle focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary rounded-full group"
                aria-label="More information"
            >
                <Info size={14} className="opacity-70 group-hover:opacity-100" />
            </button>
            <FloatingPortal>
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            ref={refs.setFloating}
                            style={floatingStyles}
                            {...getFloatingProps()}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 6 }}
                            transition={{ duration: 0.14 }}
                            className="z-50 max-w-sm bg-bg-elevated border border-border-strong shadow-glow rounded p-3 text-sm pointer-events-none"
                        >
                            <p className="text-text-primary mb-2 leading-relaxed">{content}</p>
                            {whyItMatters && (
                                <p className="text-text-secondary italic mb-3">{whyItMatters}</p>
                            )}
                            <div className="flex items-center justify-between mt-2 pt-2 border-t border-border-subtle text-xs">
                                <span className="text-text-muted font-mono truncate max-w-[150px]">{source}</span>
                                {confidence && (
                                    <div className="flex items-center gap-1.5">
                                        <div className={`w-2 h-2 rounded-full ${confidenceColors[confidence] || 'bg-text-muted'}`}></div>
                                        <span className="text-text-secondary capitalize">{confidence} Confidence</span>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </FloatingPortal>
        </>
    );
}
