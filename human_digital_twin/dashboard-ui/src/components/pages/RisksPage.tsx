'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Shield, AlertTriangle, CheckCircle, TrendingUp, TrendingDown,
    Minus, Activity, Heart, Brain, Pill, Info, ChevronRight, Speaker
} from 'lucide-react';
import {
    RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
    ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell
} from 'recharts';
import SpotlightCard from '@/components/ui/SpotlightCard';

interface Risk {
    type: string;
    level: 'low' | 'moderate' | 'high' | 'critical';
    probability: number;
    trend: 'improving' | 'stable' | 'worsening';
}

interface RisksPageProps {
    patient: {
        name: string;
        age: number;
        conditions: string[];
    };
    risks: Risk[];
}

const riskFactors = [
    { factor: 'Age', score: 45, max: 100 },
    { factor: 'BMI', score: 28, max: 50 },
    { factor: 'Blood Pressure', score: 65, max: 100 },
    { factor: 'Cholesterol', score: 42, max: 100 },
    { factor: 'Blood Sugar', score: 55, max: 100 },
    { factor: 'Smoking', score: 0, max: 100 },
    { factor: 'Exercise', score: 30, max: 100 },
    { factor: 'Family History', score: 60, max: 100 },
];

const radarData = [
    { subject: 'Cardiovascular', A: 23, fullMark: 100 },
    { subject: 'Diabetes', A: 12, fullMark: 100 },
    { subject: 'Vitamin D', A: 65, fullMark: 100 },
    { subject: 'Kidney', A: 8, fullMark: 100 },
    { subject: 'Liver', A: 5, fullMark: 100 },
    { subject: 'Cancer', A: 15, fullMark: 100 },
];

const recommendations = [
    { id: 1, title: 'Increase Vitamin D intake', priority: 'high', category: 'Nutrition' },
    { id: 2, title: 'Regular cardiovascular exercise', priority: 'medium', category: 'Lifestyle' },
    { id: 3, title: 'Monitor blood pressure weekly', priority: 'medium', category: 'Monitoring' },
    { id: 4, title: 'Schedule lipid panel test', priority: 'low', category: 'Testing' },
    { id: 5, title: 'Reduce sodium intake', priority: 'medium', category: 'Nutrition' },
];

export default function RisksPage({ patient, risks }: RisksPageProps) {
    const [selectedRisk, setSelectedRisk] = useState<string | null>(null);

    const allRisks = [
        ...risks,
        { type: 'Kidney Disease', level: 'low' as const, probability: 0.08, trend: 'stable' as const },
        { type: 'Liver Disease', level: 'low' as const, probability: 0.05, trend: 'stable' as const },
        { type: 'Cancer Risk', level: 'low' as const, probability: 0.15, trend: 'stable' as const },
    ];

    const getLevelStyles = (level: string) => {
        switch (level) {
            case 'low': return { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20', color: '#34d399' };
            case 'moderate': return { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20', color: '#fbbf24' };
            case 'high': return { bg: 'bg-orange-500/10', text: 'text-orange-500', border: 'border-orange-500/20', color: '#f97316' };
            case 'critical': return { bg: 'bg-red-500/10', text: 'text-red-500', border: 'border-red-500/20', color: '#ef4444' };
            default: return { bg: 'bg-slate-800/50', text: 'text-slate-400', border: 'border-slate-700/50', color: '#94a3b8' };
        }
    };

    return (
        <motion.div
            key="risks"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6 p-6"
        >
            <div className="flex items-center justify-between mb-2">
                <div>
                    <h2 className="text-2xl font-bold text-white font-heading tracking-wider flex items-center gap-2">
                        <Shield className="w-6 h-6 text-violet-500" />
                        RISK ANALYSIS
                    </h2>
                    <p className="text-slate-400 font-mono text-xs mt-1">AI-DRIVEN PATHOLOGY PREDICTION ENGINE</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
                    </span>
                    <span className="text-xs font-mono text-violet-400">GENOME SEQUENCED</span>
                </div>
            </div>

            {/* Risk Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {allRisks.map((risk, index) => {
                    const styles = getLevelStyles(risk.level);
                    return (
                        <motion.div
                            key={risk.type}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            onClick={() => setSelectedRisk(risk.type)}
                            className="h-full"
                        >
                            <SpotlightCard
                                className={`h-full cursor-pointer transition-all hover:scale-105 border ${selectedRisk === risk.type ? 'border-violet-500 ring-1 ring-violet-500/50' : 'border-white/5'}`}
                                spotlightColor={styles.color}
                            >
                                <div className="flex items-center justify-between mb-3">
                                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider ${styles.bg} ${styles.text} border ${styles.border}`}>
                                        {risk.level}
                                    </span>
                                    {risk.trend === 'improving' && <TrendingDown className="w-4 h-4 text-emerald-400" />}
                                    {risk.trend === 'worsening' && <TrendingUp className="w-4 h-4 text-red-400" />}
                                    {risk.trend === 'stable' && <Minus className="w-4 h-4 text-slate-500" />}
                                </div>
                                <p className="text-xs font-medium text-slate-400 uppercase tracking-wide mb-1 min-h-[32px]">{risk.type}</p>
                                <p className="text-3xl font-bold font-mono" style={{ color: styles.color, textShadow: `0 0 20px ${styles.color}40` }}>
                                    {(risk.probability * 100).toFixed(0)}%
                                </p>
                            </SpotlightCard>
                        </motion.div>
                    );
                })}
            </div>

            <div className="grid grid-cols-12 gap-6">
                {/* Radar Chart */}
                <div className="col-span-12 lg:col-span-6">
                    <SpotlightCard className="p-6 h-full border-white/10 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-violet-600/10 blur-[100px] rounded-full -z-10" />
                        <h3 className="text-lg font-bold text-white font-heading tracking-wide mb-6 flex items-center gap-2">
                            <Activity className="w-5 h-5 text-fuchsia-500" />
                            RISK PROFILE OVERVIEW
                        </h3>
                        <div className="h-80 w-full relative z-10">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                                    <PolarGrid stroke="#334155" strokeDasharray="3 3" />
                                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#94a3b8', fontFamily: 'monospace' }} />
                                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                    <Radar
                                        name="Risk Score"
                                        dataKey="A"
                                        stroke="#8b5cf6"
                                        strokeWidth={2}
                                        fill="#8b5cf6"
                                        fillOpacity={0.4}
                                    />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }}
                                        itemStyle={{ color: '#a78bfa', fontFamily: 'monospace' }}
                                        labelStyle={{ color: '#94a3b8', fontFamily: 'monospace', marginBottom: '4px' }}
                                    />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>
                    </SpotlightCard>
                </div>

                {/* Risk Factors Bar Chart */}
                <div className="col-span-12 lg:col-span-6">
                    <SpotlightCard className="p-6 h-full border-white/10">
                        <h3 className="text-lg font-bold text-white font-heading tracking-wide mb-6 flex items-center gap-2">
                            <Brain className="w-5 h-5 text-cyan-400" />
                            CONTRIBUTING FACTORS
                        </h3>
                        <div className="h-80 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={riskFactors} layout="vertical" margin={{ left: 40 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                                    <XAxis type="number" domain={[0, 100]} stroke="#475569" fontSize={10} fontFamily="monospace" tickLine={false} axisLine={false} />
                                    <YAxis dataKey="factor" type="category" stroke="#94a3b8" fontSize={11} width={100} fontFamily="monospace" tickLine={false} axisLine={false} />
                                    <Tooltip
                                        cursor={{ fill: '#ffffff05' }}
                                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }}
                                        itemStyle={{ color: '#fff', fontFamily: 'monospace' }}
                                        labelStyle={{ color: '#94a3b8', fontFamily: 'monospace' }}
                                    />
                                    <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={20}>
                                        {riskFactors.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#8b5cf6' : '#6366f1'} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </SpotlightCard>
                </div>

                {/* AI Recommendations */}
                <div className="col-span-12 lg:col-span-8">
                    <SpotlightCard className="p-6 h-full border-white/10">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-white font-heading tracking-wide flex items-center gap-2">
                                <Brain className="w-5 h-5 text-violet-400" />
                                AI RECOMMENDATIONS
                            </h3>
                            <span className="text-xs font-mono text-violet-400 bg-violet-500/10 px-2 py-1 rounded border border-violet-500/20">
                                {recommendations.length} SUGGESTIONS
                            </span>
                        </div>
                        <div className="space-y-3">
                            {recommendations.map((rec, index) => (
                                <motion.div
                                    key={rec.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="group flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-violet-500/30 hover:bg-white/10 transition-all cursor-pointer"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`w-2 h-2 rounded-full shadow-[0_0_10px] ${rec.priority === 'high' ? 'bg-red-500 shadow-red-500/50' :
                                            rec.priority === 'medium' ? 'bg-amber-500 shadow-amber-500/50' : 'bg-emerald-500 shadow-emerald-500/50'
                                            }`} />
                                        <div>
                                            <p className="font-bold text-slate-200 group-hover:text-white transition-colors">{rec.title}</p>
                                            <p className="text-xs text-slate-500 font-mono mt-0.5">{rec.category.toUpperCase()}</p>
                                        </div>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-slate-600 group-hover:text-violet-400 transition-colors" />
                                </motion.div>
                            ))}
                        </div>
                    </SpotlightCard>
                </div>

                {/* Quick Stats */}
                <div className="col-span-12 lg:col-span-4 space-y-4">
                    <SpotlightCard className="p-6 border-white/10">
                        <h4 className="font-heading tracking-wide text-white mb-4 flex items-center gap-2">
                            <Info className="w-4 h-4 text-violet-400" />
                            RISK SUMMARY
                        </h4>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                                <span className="text-slate-400 text-xs font-mono">OVERALL RISK</span>
                                <span className="px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-full text-xs font-bold font-mono">MODERATE</span>
                            </div>
                            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                                <span className="text-slate-400 text-xs font-mono">HIGH PRIORITY</span>
                                <span className="font-bold text-white font-mono">1</span>
                            </div>
                            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                                <span className="text-slate-400 text-xs font-mono">LAST SCAN</span>
                                <span className="font-bold text-violet-400 font-mono">TODAY</span>
                            </div>
                        </div>
                    </SpotlightCard>

                    <SpotlightCard className="p-6 border-white/10">
                        <h4 className="font-heading tracking-wide text-white mb-4 flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4 text-amber-400" />
                            CURRENT CONDITIONS
                        </h4>
                        <div className="space-y-2">
                            {patient.conditions.map((condition, i) => (
                                <div key={i} className="flex items-center gap-3 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                                    <AlertTriangle className="w-4 h-4 text-red-500" />
                                    <span className="text-sm font-bold text-red-400">{condition}</span>
                                </div>
                            ))}
                        </div>
                    </SpotlightCard>
                </div>
            </div>
        </motion.div>
    );
}
