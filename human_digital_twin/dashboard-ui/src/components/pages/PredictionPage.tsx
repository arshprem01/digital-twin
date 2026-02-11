'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    TrendingUp, Calendar, Activity, Heart, Scale,
    AlertCircle, CheckCircle, ArrowRight
} from 'lucide-react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    AreaChart, Area
} from 'recharts';

interface PredictionPageProps {
    patient: {
        name: string;
        age: number;
        gender: string;
        weight: number;
        height: number;
    };
}

// Generate predictive data based on current age/stats
const generatePredictions = (startAge: number, startWeight: number) => {
    const years = [0, 5, 10, 15, 20];
    return years.map(year => {
        const age = startAge + year;
        const weightTrend = startWeight + (year * 0.5); // Slight gain trend
        const heartRisk = 10 + (age * 0.5) + (year * 0.2); // Risk increases with age

        return {
            year: `+${year}y`,
            age,
            weight: weightTrend,
            heartRisk: Math.min(100, heartRisk),
            metabolicScore: Math.max(0, 100 - (age * 0.8)),
            activityLevel: Math.max(0, 80 - (age * 0.3))
        };
    });
};

export default function PredictionPage({ patient }: PredictionPageProps) {
    const [selectedMetric, setSelectedMetric] = useState('heartRisk');
    const [intervention, setIntervention] = useState('none'); // none, lifestyle, medication

    // Base predictions
    const baseData = generatePredictions(patient.age, patient.weight);

    // Modified data based on intervention
    const predictionData = baseData.map(d => {
        if (intervention === 'lifestyle') {
            return {
                ...d,
                weight: d.weight * 0.95, // 5% weight loss
                heartRisk: d.heartRisk * 0.7, // 30% risk reduction
                metabolicScore: d.metabolicScore * 1.2 // 20% improvement
            };
        }
        if (intervention === 'medication') {
            return {
                ...d,
                heartRisk: d.heartRisk * 0.85, // 15% risk reduction
                metabolicScore: d.metabolicScore * 1.1
            };
        }
        return d;
    });

    const getMetricLabel = (key: string) => {
        switch (key) {
            case 'heartRisk': return 'CV Risk Probability (%)';
            case 'metabolicScore': return 'Metabolic Health Score';
            case 'weight': return 'Projected Weight (kg)';
            default: return '';
        }
    };

    const getMetricColor = (key: string) => {
        switch (key) {
            case 'heartRisk': return '#ef4444';
            case 'metabolicScore': return '#22c55e';
            case 'weight': return '#3b82f6';
            default: return '#64748b';
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
        >
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold font-heading text-white flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center border border-violet-500/30 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                            <TrendingUp className="w-6 h-6 text-violet-400" />
                        </div>
                        Predictive Health Timeline
                    </h2>
                    <p className="text-slate-400 mt-1 ml-1">AI-powered long-term health projections & scenario modeling</p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-violet-500/10 text-violet-300 rounded-xl font-medium border border-violet-500/20 shadow-[0_0_10px_rgba(139,92,246,0.1)]">
                    <Calendar className="w-4 h-4" />
                    Projection: 2024 - 2044
                </div>
            </div>

            <div className="grid grid-cols-12 gap-6">
                {/* Main Intervention Controls */}
                <div className="col-span-12 lg:col-span-4 space-y-6">
                    <div className="glass-premium rounded-2xl p-6 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-violet-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>

                        <h3 className="font-bold text-lg text-white mb-6 font-heading flex items-center gap-2">
                            <Scale className="w-5 h-5 text-cyan-400" />
                            Simulation Parameters
                        </h3>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-xs font-bold text-slate-400 mb-3 uppercase tracking-wider">Lifestyle Intervention</label>
                                <div className="space-y-3">
                                    <button
                                        onClick={() => setIntervention('none')}
                                        className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-300 group ${intervention === 'none'
                                            ? 'bg-slate-800/80 text-white border-slate-600 shadow-[0_0_15px_rgba(148,163,184,0.2)]'
                                            : 'bg-slate-900/40 text-slate-400 border-white/5 hover:border-slate-600 hover:bg-slate-800/40'
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`w-3 h-3 rounded-full transition-colors ${intervention === 'none' ? 'bg-slate-400 shadow-[0_0_8px_rgba(148,163,184,0.8)]' : 'bg-slate-700'}`}></div>
                                            <span className="font-medium">Current Trajectory</span>
                                        </div>
                                    </button>

                                    <button
                                        onClick={() => setIntervention('lifestyle')}
                                        className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-300 group ${intervention === 'lifestyle'
                                            ? 'bg-emerald-500/20 text-white border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                                            : 'bg-slate-900/40 text-slate-400 border-white/5 hover:border-emerald-500/30 hover:bg-emerald-500/5 hover:text-emerald-400'
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`w-3 h-3 rounded-full transition-colors ${intervention === 'lifestyle' ? 'bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.8)]' : 'bg-slate-700 group-hover:bg-emerald-500/50'}`}></div>
                                            <span className="font-medium">Optimum Lifestyle</span>
                                        </div>
                                        {intervention === 'lifestyle' && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}><CheckCircle className="w-5 h-5 text-emerald-400" /></motion.div>}
                                    </button>

                                    <button
                                        onClick={() => setIntervention('medication')}
                                        className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-300 group ${intervention === 'medication'
                                            ? 'bg-blue-500/20 text-white border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.3)]'
                                            : 'bg-slate-900/40 text-slate-400 border-white/5 hover:border-blue-500/30 hover:bg-blue-500/5 hover:text-blue-400'
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`w-3 h-3 rounded-full transition-colors ${intervention === 'medication' ? 'bg-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.8)]' : 'bg-slate-700 group-hover:bg-blue-500/50'}`}></div>
                                            <span className="font-medium">Medical Intervention</span>
                                        </div>
                                        {intervention === 'medication' && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}><CheckCircle className="w-5 h-5 text-blue-400" /></motion.div>}
                                    </button>
                                </div>
                            </div>

                            <div className="p-5 bg-slate-900/60 rounded-xl border border-white/5 relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <h4 className="font-bold text-slate-300 mb-4 text-sm uppercase tracking-wider border-b border-white/5 pb-2">Projected Outcomes</h4>
                                <ul className="space-y-4 text-sm">
                                    <li className="flex items-center justify-between">
                                        <span className="text-slate-400 flex items-center gap-2"><Heart className="w-4 h-4 text-slate-600" /> Life Expectancy</span>
                                        <span className={`font-bold font-heading text-lg ${intervention !== 'none' ? 'text-emerald-400 text-glow' : 'text-slate-500'}`}>
                                            {intervention === 'lifestyle' ? '+5.2 years' : intervention === 'medication' ? '+2.1 years' : 'Baseline'}
                                        </span>
                                    </li>
                                    <li className="flex items-center justify-between">
                                        <span className="text-slate-400 flex items-center gap-2"><Activity className="w-4 h-4 text-slate-600" /> Disease Onset</span>
                                        <span className={`font-bold font-heading text-lg ${intervention !== 'none' ? 'text-emerald-400 text-glow' : 'text-slate-500'}`}>
                                            {intervention === 'lifestyle' ? 'Delayed 8y' : intervention === 'medication' ? 'Delayed 3y' : 'Baseline'}
                                        </span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Charts Area */}
                <div className="col-span-12 lg:col-span-8">
                    <div className="glass-premium rounded-2xl p-6 h-full flex flex-col relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-violet-500/50 to-transparent opacity-50"></div>

                        <div className="flex flex-wrap items-center gap-3 mb-8">
                            {(['heartRisk', 'metabolicScore', 'weight'] as const).map((metric) => (
                                <button
                                    key={metric}
                                    onClick={() => setSelectedMetric(metric)}
                                    className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${selectedMetric === metric
                                        ? 'bg-slate-100 text-slate-900 shadow-[0_0_20px_rgba(255,255,255,0.3)] scale-105'
                                        : 'bg-slate-900/50 text-slate-400 border border-white/5 hover:bg-slate-800 hover:text-white hover:border-white/10'
                                        }`}
                                >
                                    {getMetricLabel(metric)}
                                </button>
                            ))}
                        </div>

                        <div className="flex-1 min-h-[350px] w-full relative">
                            {/* Chart Background Glow */}
                            <div className="absolute inset-0 bg-gradient-to-t from-violet-500/5 to-transparent rounded-xl pointer-events-none"></div>

                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={predictionData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor={getMetricColor(selectedMetric)} stopOpacity={0.6} />
                                            <stop offset="95%" stopColor={getMetricColor(selectedMetric)} stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis
                                        dataKey="year"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }}
                                        dy={10}
                                    />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }}
                                        dx={-10}
                                    />
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: 'rgba(15, 23, 42, 0.9)',
                                            borderRadius: '12px',
                                            border: '1px solid rgba(255,255,255,0.1)',
                                            boxShadow: '0 0 20px rgba(0,0,0,0.5)',
                                            color: '#f8fafc'
                                        }}
                                        itemStyle={{ color: '#e2e8f0' }}
                                        cursor={{ stroke: 'rgba(255,255,255,0.2)', strokeWidth: 1, strokeDasharray: '4 4' }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey={selectedMetric}
                                        stroke={getMetricColor(selectedMetric)}
                                        fillOpacity={1}
                                        fill="url(#colorMetric)"
                                        strokeWidth={3}
                                        animationDuration={1500}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="mt-8 flex items-start gap-4 p-5 bg-amber-500/10 rounded-xl border border-amber-500/20 relative group">
                            <div className="absolute inset-0 bg-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            <div className="w-10 h-10 rounded-full bg-amber-500/20 flex-shrink-0 flex items-center justify-center border border-amber-500/30 shadow-[0_0_10px_rgba(245,158,11,0.2)]">
                                <AlertCircle className="w-5 h-5 text-amber-500" />
                            </div>
                            <div className="relative z-10">
                                <h4 className="font-bold text-amber-400 mb-1 flex items-center gap-2">AI Insight <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-[10px] text-amber-300 border border-amber-500/30">CONFIDENCE: 92%</span></h4>
                                <p className="text-sm text-amber-200/80 leading-relaxed">
                                    Current trajectory indicates a modest increase in cardiovascular risk over the next 10 years.
                                    Implementing <span className="text-amber-100 font-bold">lifestyle changes</span> now could flatten this curve significantly.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
