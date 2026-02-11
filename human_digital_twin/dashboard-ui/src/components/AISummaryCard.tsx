'use client';

import { motion } from 'framer-motion';
import { Sparkles, Activity, Pill, TrendingUp, AlertCircle, FileText, CheckCircle2, AlertTriangle } from 'lucide-react';

export interface AISummaryData {
    overallSummary: string;
    keyConditions: string[];
    medications: string[];
    trends: string[];
    nextSteps: string;
    findings: {
        category: string;
        param: string;
        value: string;
        unit: string;
        status: 'normal' | 'high' | 'low' | 'critical';
    }[];
}

interface AISummaryCardProps {
    data: AISummaryData | null;
    isLoading: boolean;
}

export default function AISummaryCard({ data, isLoading }: AISummaryCardProps) {
    if (isLoading) {
        return (
            <div className="glass-card p-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-blue-500/5 animate-pulse" />
                <div className="flex items-center gap-3 mb-4">
                    <Sparkles className="w-5 h-5 text-cyan-400 animate-spin-slow" />
                    <h3 className="text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                        Analyzing Medical Report...
                    </h3>
                </div>
                <div className="space-y-3">
                    <div className="h-4 bg-white/5 rounded w-3/4 animate-pulse" />
                    <div className="h-4 bg-white/5 rounded w-full animate-pulse" />
                    <div className="h-4 bg-white/5 rounded w-5/6 animate-pulse" />
                </div>
                <div className="mt-6 pt-4 border-t border-white/5">
                    <p className="text-xs text-slate-500 mb-2">Scanning line items...</p>
                    <div className="space-y-2">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="h-8 bg-white/5 rounded w-full animate-pulse" />
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    if (!data) return null;

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'high': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
            case 'low': return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
            case 'critical': return 'text-red-400 bg-red-500/10 border-red-500/20';
            default: return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-0 relative overflow-hidden group border-cyan-500/30"
        >
            {/* Glow Effects */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl -z-10 group-hover:bg-cyan-500/20 transition-colors" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -z-10" />

            {/* Header */}
            <div className="p-5 border-b border-white/10 bg-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg shadow-lg shadow-cyan-500/20">
                        <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white">AI Medical Report Analysis</h3>
                        <p className="text-xs text-cyan-300">Detailed Line-by-Line Extraction</p>
                    </div>
                </div>
                <div className="px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-[10px] text-cyan-400 font-mono">
                    CONFIDENCE: 98.5%
                </div>
            </div>

            <div className="p-6 space-y-8">
                {/* 1. Overall Summary */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="col-span-1 md:col-span-2">
                        <h4 className="text-sm font-semibold text-slate-300 mb-2 flex items-center gap-2">
                            <FileText className="w-4 h-4 text-slate-500" />
                            Executive Summary
                        </h4>
                        <p className="text-sm text-slate-300 leading-relaxed bg-white/5 p-4 rounded-xl border border-white/5">
                            {data.overallSummary}
                        </p>
                    </div>

                    {/* Key Conditions */}
                    <div>
                        <h4 className="text-sm font-semibold text-slate-300 mb-2 flex items-center gap-2">
                            <AlertCircle className="w-4 h-4 text-rose-400" />
                            Detected Conditions
                        </h4>
                        <ul className="space-y-2">
                            {data.keyConditions.map((condition, i) => (
                                <li key={i} className="text-sm text-slate-400 flex items-start gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5" />
                                    {condition}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Medications */}
                    <div>
                        <h4 className="text-sm font-semibold text-slate-300 mb-2 flex items-center gap-2">
                            <Pill className="w-4 h-4 text-emerald-400" />
                            Active/Suggested Meds
                        </h4>
                        <div className="flex flex-wrap gap-2">
                            {data.medications.map((med, i) => (
                                <span key={i} className="text-xs px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                    {med}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 2. Detailed Findings Table (Line-by-Line) */}
                <div>
                    <h4 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
                        <Activity className="w-4 h-4 text-cyan-400" />
                        Detailed Line-Item Extraction
                    </h4>
                    <div className="overflow-hidden rounded-xl border border-white/10 bg-white/5">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-white/5 border-b border-white/10 text-xs text-slate-400">
                                    <th className="p-3 font-medium">Parameter</th>
                                    <th className="p-3 font-medium">Value</th>
                                    <th className="p-3 font-medium">Ref Range / Unit</th>
                                    <th className="p-3 font-medium text-right">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {(data.findings || []).map((item, i) => (
                                    <tr key={i} className="hover:bg-white/5 transition-colors">
                                        <td className="p-3 text-sm text-slate-300">
                                            {item.param}
                                            <span className="block text-[10px] text-slate-500">{item.category}</span>
                                        </td>
                                        <td className="p-3 text-sm font-mono text-white">{item.value}</td>
                                        <td className="p-3 text-xs text-slate-500">{item.unit}</td>
                                        <td className="p-3 text-right">
                                            <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] border ${getStatusColor(item.status)}`}>
                                                {item.status === 'normal' && <CheckCircle2 className="w-3 h-3" />}
                                                {item.status !== 'normal' && <AlertTriangle className="w-3 h-3" />}
                                                {item.status.toUpperCase()}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* 3. Trends & Next Steps */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="col-span-1 md:col-span-2">
                        <h4 className="text-sm font-semibold text-slate-300 mb-2 flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-blue-400" />
                            Longitudinal Trends
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {data.trends.map((trend, i) => (
                                <div key={i} className="bg-blue-900/10 border border-blue-500/10 p-3 rounded-lg flex items-center gap-3">
                                    <div className="w-1 h-8 bg-blue-500 rounded-full" />
                                    <span className="text-sm text-blue-200">{trend}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="col-span-1 md:col-span-2 pt-2">
                        <div className="flex items-start gap-4 bg-indigo-500/10 p-4 rounded-xl border border-indigo-500/20">
                            <Activity className="w-5 h-5 text-indigo-400 mt-1" />
                            <div>
                                <h4 className="text-sm font-semibold text-indigo-300">AI Recommendation</h4>
                                <p className="text-sm text-indigo-200/80 mt-1 leading-relaxed">{data.nextSteps}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
