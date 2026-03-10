import React, { useEffect } from 'react';
import HeroSection from '../components/sections/HeroSection';
import InsightsSection from '../components/sections/InsightsSection';
import VerdictSection from '../components/sections/VerdictSection';
import TrendLine from '../components/charts/TrendLine';
import BarComparison from '../components/charts/BarComparison';
import SectionLabel from '../components/ui/SectionLabel';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';
import { useDashboardStore } from '../store/dashboardStore';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Home, Lightbulb, PieChart, ShieldAlert } from 'lucide-react';

const SECTIONS_CONFIG = [
    { id: 'hero', label: 'Overview', icon: Home },
    { id: 'insights', label: 'Insights', icon: Lightbulb },
    { id: 'data', label: 'Data & Trends', icon: PieChart },
    { id: 'verdict', label: 'Verdict', icon: ShieldAlert }
];

export default function DashboardRenderer() {
    const { documentData, setActiveSection } = useDashboardStore();
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

    // Simple scroll spy logic
    useEffect(() => {
        const handleScroll = () => {
            const sections = SECTIONS_CONFIG.map(s => document.getElementById(s.id)).filter(Boolean);
            let currentActiveId = SECTIONS_CONFIG[0].id;

            for (const section of sections) {
                const top = section.getBoundingClientRect().top;
                if (top < 300) { // Offset threshold
                    currentActiveId = section.id;
                }
            }
            setActiveSection(currentActiveId);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [setActiveSection]);

    if (!documentData) return null;

    const { meta, kpis, insights, hiddenSignals, charts, verdict } = documentData;

    const renderChart = (chart) => {
        switch (chart.type) {
            case 'TrendLine': return <TrendLine key={chart.id} {...chart} />;
            case 'BarComparison': return <BarComparison key={chart.id} {...chart} />;
            default: return null;
        }
    };

    return (
        <div className="min-h-screen bg-bg-base relative text-text-primary selection:bg-accent-primary selection:text-bg-base">
            <div className="noise-bg" />
            <Navbar />
            <Sidebar sections={SECTIONS_CONFIG} />

            {/* Scroll Progress Bar */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-accent-primary transform origin-left z-50 md:left-64 shadow-[0_0_10px_rgba(71,191,255,0.5)]"
                style={{ scaleX }}
            />

            <main className="md:pl-64 pt-16 md:pt-0">
                <div className="max-w-[1280px] mx-auto px-6 lg:px-12 pb-24 relative z-10 transition-all duration-300">
                    <HeroSection meta={meta} kpis={kpis} />
                    <InsightsSection insights={insights} hiddenSignals={hiddenSignals} />

                    {/* Charts / Data Section */}
                    {charts && charts.length > 0 && (
                        <motion.section
                            id="data"
                            initial={{ opacity: 0, y: 28 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.6 }}
                            className="py-16 md:py-24 border-t border-border-default"
                        >
                            <SectionLabel>Data & Trends</SectionLabel>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {charts.map(renderChart)}
                            </div>
                        </motion.section>
                    )}

                    <VerdictSection verdict={verdict} overallScore={meta.overallScore} />
                </div>
            </main>
        </div>
    );
}
