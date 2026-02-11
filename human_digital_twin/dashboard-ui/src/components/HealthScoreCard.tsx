'use client';

import { motion } from 'framer-motion';
import { Activity, TrendingUp, ChevronRight, Sparkles } from 'lucide-react';
import SpotlightCard from '@/components/ui/SpotlightCard';

interface HealthScoreCardProps {
    score: number;
}

export default function HealthScoreCard({ score }: HealthScoreCardProps) {
    const circumference = 2 * Math.PI * 45;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    const getScoreColor = (s: number) => {
        if (s >= 90) return '#0DB8D3'; // Cyan (Arctic Primary)
        if (s >= 70) return '#1B7FDC'; // Ocean Blue
        if (s >= 50) return '#065B98'; // Deep Blue
        return '#ef4444'; // Red (Keep for critical)
    };

    const getScoreGradient = (s: number) => {
        if (s >= 90) return 'from-cyan-400 to-blue-500';
        if (s >= 70) return 'from-blue-500 to-indigo-600';
        if (s >= 50) return 'from-indigo-500 to-violet-600';
        return 'from-red-500 to-rose-600';
    };

    const color = getScoreColor(score);
    const gradientClass = getScoreGradient(score);
    const label = score >= 90 ? 'Excellent' : score >= 70 ? 'Good' : score >= 50 ? 'Fair' : 'Critical';

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="w-full h-full"
        >
            <SpotlightCard className="p-6 relative overflow-hidden h-full" spotlightColor={color + '40'}>
                {/* Background Glow */}
                <div
                    className="absolute top-0 right-0 w-40 h-40 blur-3xl rounded-full opacity-10 pointer-events-none"
                    style={{ backgroundColor: color }}
                />

                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider font-heading">Health Score</h3>
                        <p className="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-cyan-400" />
                            Real-time AI Analysis
                        </p>
                    </div>
                    <div className="p-2 rounded-xl bg-white/5 border border-white/10">
                        <Activity className="w-5 h-5 text-slate-400" />
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    {/* Circular Gauge */}
                    <div className="relative w-28 h-28 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90">
                            {/* Track */}
                            <circle
                                cx="56"
                                cy="56"
                                r="45"
                                stroke="#334155"
                                strokeWidth="8"
                                fill="transparent"
                                className="opacity-50"
                            />
                            {/* Progress */}
                            <motion.circle
                                initial={{ strokeDashoffset: circumference }}
                                animate={{ strokeDashoffset }}
                                transition={{ duration: 1.5, ease: "easeOut" }}
                                cx="56"
                                cy="56"
                                r="45"
                                stroke={color}
                                strokeWidth="8"
                                fill="transparent"
                                strokeDasharray={circumference}
                                strokeLinecap="round"
                                className="drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]"
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-3xl font-bold text-white">{Math.round(score)}</span>
                        </div>
                    </div>

                    {/* Metrics */}
                    <div className="flex-1 space-y-3">
                        <div>
                            <h4 className={`text-2xl font-bold bg-gradient-to-r ${gradientClass} bg-clip-text text-transparent tracking-tight font-heading`}>
                                {label}
                            </h4>
                            <p className="text-sm text-slate-400">Top 5% of age group</p>
                        </div>

                        <div className="flex items-center gap-2 px-3 py-1.5 bg-cyan-500/10 rounded-lg w-fit border border-cyan-500/20">
                            <TrendingUp className="w-3 h-3 text-cyan-400" />
                            <span className="text-xs font-medium text-cyan-400">+2.4%</span>
                            <span className="text-[10px] text-slate-500">this week</span>
                        </div>
                    </div>
                </div>

                {/* Bottom Actions */}
                <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full mt-6 py-3 rounded-xl glass-subtle hover:bg-white/5 text-xs font-medium text-slate-300 transition-all uppercase tracking-wider flex items-center justify-center gap-2 group border border-white/5"
                >
                    View Analysis
                    <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </motion.button>
            </SpotlightCard>
        </motion.div>
    );
}
