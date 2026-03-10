import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileText, X } from 'lucide-react';

export default function UploadPage({ onUpload }) {
    const [isDragging, setIsDragging] = useState(false);
    const [file, setFile] = useState(null);

    const handleDragOver = useCallback((e) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0]);
        }
    }, []);

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const currentYear = new Date().getFullYear();

    return (
        <div className="min-h-screen bg-bg-base relative overflow-hidden flex flex-col items-center justify-center p-6">
            <div className="noise-bg" />

            {/* Animated hero mesh background */}
            <motion.div
                animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.4, 0.3],
                    rotate: [0, 5, 0]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-primary/20 rounded-full blur-[100px] pointer-events-none"
            />

            <div className="relative z-10 w-full max-w-2xl text-center mb-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-bg-surface border border-border-strong text-xs font-mono text-text-secondary mb-6 shadow-sm">
                        <span className="w-2 h-2 rounded-full bg-accent-primary animate-pulse" />
                        Universal Document Engine Version {currentYear}
                    </div>
                    <h1 className="text-display text-text-primary display-font tracking-tight mb-4 leading-none lowercase">
                        Intelligence <span className="text-accent-primary drop-shadow-[0_0_15px_rgba(71,191,255,0.3)]">Unlocked</span>
                    </h1>
                    <p className="text-body text-text-secondary max-w-lg mx-auto leading-relaxed">
                        Attach any document (PDF, CSV, XLSX, deck, report). The system will read, analyze, and construct an interactive dashboard customized to its contents.
                    </p>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className={`relative z-10 w-full max-w-2xl bg-bg-surface/80 backdrop-blur-md border-2 border-dashed rounded-xl p-12 transition-all duration-300 ${isDragging
                        ? 'border-accent-primary bg-accent-primary/5 shadow-glow'
                        : 'border-border-strong hover:border-text-secondary hover:bg-bg-elevated'
                    }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                <input
                    type="file"
                    id="file-upload"
                    className="hidden"
                    onChange={handleFileChange}
                    accept=".pdf,.csv,.xlsx,.doc,.docx,.txt,.json"
                />

                {!file ? (
                    <label htmlFor="file-upload" className="flex flex-col items-center justify-center cursor-pointer h-full">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-16 h-16 rounded-full bg-bg-elevated flex items-center justify-center mb-6 border border-border-subtle shadow-sm group"
                        >
                            <Upload className="text-text-secondary group-hover:text-accent-primary transition-colors" size={24} />
                        </motion.div>
                        <h3 className="text-h3 text-text-primary mb-2 font-medium">Drag & drop your document here</h3>
                        <p className="text-body text-text-muted mb-6">or click to browse your files</p>
                        <div className="text-xs text-text-disabled font-mono flex gap-3 select-none">
                            <span>PDF</span><span>CSV</span><span>XLSX</span><span>TXT</span><span>JSON</span>
                        </div>
                    </label>
                ) : (
                    <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded bg-bg-elevated flex items-center justify-center mb-4 border border-border-strong relative z-0">
                            <FileText className="text-accent-primary" size={28} />
                            <button
                                onClick={() => setFile(null)}
                                className="absolute -top-2 -right-2 w-6 h-6 bg-semantic-negative text-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform cursor-pointer"
                            >
                                <X size={14} />
                            </button>
                        </div>
                        <h3 className="text-text-primary font-medium mb-1 truncate max-w-sm" title={file.name}>{file.name}</h3>
                        <p className="text-text-muted text-sm mb-8 font-mono">{(file.size / 1024 / 1024).toFixed(2)} MB</p>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => onUpload(file)}
                            className="px-8 py-3 bg-accent-primary text-[#0D0F14] rounded font-bold tracking-wide shadow-[0_0_20px_rgba(71,191,255,0.3)] hover:shadow-[0_0_30px_rgba(71,191,255,0.5)] transition-shadow uppercase"
                        >
                            Generate Dashboard
                        </motion.button>
                    </div>
                )}
            </motion.div>
        </div>
    );
}
