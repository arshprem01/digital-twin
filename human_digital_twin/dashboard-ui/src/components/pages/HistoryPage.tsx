'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    History, TrendingUp, TrendingDown, Minus, Trash2,
    Calendar, Weight, Heart, Thermometer, Activity
} from 'lucide-react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { HealthSnapshot } from '@/hooks/useHealthData';

interface HistoryPageProps {
    history: HealthSnapshot[];
    onDeleteSnapshot: (id: string) => void;
    getMetricHistory: (metric: keyof HealthSnapshot) => { date: string; value: number }[];
    getTrend: (metric: keyof HealthSnapshot) => { change: number; direction: 'up' | 'down' | 'stable'; percentage: number } | null;
}

const metricConfigs = [
    { key: 'weight', label: 'Weight (kg)', icon: Weight, color: '#3b82f6', goodDirection: 'down' }, // Blue
    { key: 'heartRate', label: 'Heart Rate (bpm)', icon: Heart, color: '#ec4899', goodDirection: 'stable' }, // Pink
    { key: 'systolicBP', label: 'Systolic BP (mmHg)', icon: Activity, color: '#8b5cf6', goodDirection: 'down' }, // Violet
    { key: 'diastolicBP', label: 'Diastolic BP (mmHg)', icon: Activity, color: '#a78bfa', goodDirection: 'down' }, // Light Violet
    { key: 'temperature', label: 'Temperature (°C)', icon: Thermometer, color: '#f59e0b', goodDirection: 'stable' }, // Amber
    { key: 'spO2', label: 'SpO2 (%)', icon: Activity, color: '#10b981', goodDirection: 'up' }, // Emerald
] as const;

export default function HistoryPage({ history, onDeleteSnapshot, getMetricHistory, getTrend }: HistoryPageProps) {
    const [selectedMetric, setSelectedMetric] = useState<string>('weight');

    const chartData = getMetricHistory(selectedMetric as keyof HealthSnapshot);
    const selectedConfig = metricConfigs.find(m => m.key === selectedMetric);

    const getTrendIcon = (direction: 'up' | 'down' | 'stable', goodDirection: string) => {
        if (direction === 'stable') return <Minus className="w-4 h-4 text-slate-500" />;
        const isGood = direction === goodDirection || (goodDirection === 'stable' && Math.abs(0) < 5);
        const Icon = direction === 'up' ? TrendingUp : TrendingDown;
        return <Icon className={`w-4 h-4 ${isGood ? 'text-emerald-400' : 'text-red-400'}`} />;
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
                        <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.3)]">
                            <History className="w-6 h-6 text-indigo-400" />
                        </div>
                        Health History
                    </h2>
                    <p className="text-slate-400 mt-1 ml-1">Track your progress over time with detailed analytics</p>
                </div>
                <div className="px-4 py-2 bg-indigo-500/10 text-indigo-300 rounded-xl font-medium border border-indigo-500/20 shadow-[0_0_10px_rgba(99,102,241,0.1)]">
                    {history.length} Records
                </div>
            </div>

            {history.length === 0 ? (
                <div className="glass-premium rounded-2xl p-16 text-center border-dashed border-2 border-slate-700/50">
                    <div className="w-20 h-20 rounded-full bg-slate-800/50 flex items-center justify-center mx-auto mb-6 border border-slate-700">
                        <History className="w-10 h-10 text-slate-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2 font-heading">No History Yet</h3>
                    <p className="text-slate-400 max-w-md mx-auto">Save your profile data snapshots to start tracking your health journey over time.</p>
                </div>
            ) : (
                <div className="grid grid-cols-12 gap-6">
                    {/* Metric Selector & Trends */}
                    <div className="col-span-12 lg:col-span-4 space-y-6">
                        <div className="glass-premium rounded-2xl p-6 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                            <h3 className="font-bold text-lg text-white mb-6 font-heading flex items-center gap-2">
                                <Activity className="w-5 h-5 text-indigo-400" />
                                Select Metric
                            </h3>
                            <div className="space-y-3">
                                {metricConfigs.map((config) => {
                                    const trend = getTrend(config.key as keyof HealthSnapshot);
                                    const Icon = config.icon;
                                    const isSelected = selectedMetric === config.key;
                                    return (
                                        <button
                                            key={config.key}
                                            onClick={() => setSelectedMetric(config.key)}
                                            className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-300 group ${isSelected
                                                ? 'bg-indigo-500/20 border-indigo-500/50 text-white shadow-[0_0_15px_rgba(99,102,241,0.2)]'
                                                : 'bg-slate-900/40 border-white/5 text-slate-400 hover:bg-slate-800 hover:border-slate-600 hover:text-slate-200'
                                                }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className={`p-2 rounded-lg transition-colors ${isSelected ? 'bg-indigo-500/30 text-indigo-300' : 'bg-slate-800 text-slate-500 group-hover:text-slate-300'}`}>
                                                    <Icon className="w-5 h-5" />
                                                </div>
                                                <span className="font-medium">{config.label}</span>
                                            </div>
                                            {trend && (
                                                <div className="flex items-center gap-2 bg-black/20 px-2 py-1 rounded-lg border border-white/5">
                                                    {getTrendIcon(trend.direction, config.goodDirection)}
                                                    <span className={`text-xs font-bold ${trend.direction === config.goodDirection ? 'text-emerald-400' : 'text-slate-400'}`}>{Math.abs(trend.percentage)}%</span>
                                                </div>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Chart Area */}
                    <div className="col-span-12 lg:col-span-8">
                        <div className="glass-premium rounded-2xl p-6 h-full flex flex-col relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent opacity-50"></div>
                            <h3 className="font-bold text-lg text-white mb-6 font-heading flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-cyan-400" />
                                {selectedConfig?.label} Over Time
                            </h3>
                            <div className="flex-1 min-h-[350px] w-full relative">
                                <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/5 to-transparent rounded-xl pointer-events-none"></div>
                                {chartData.length > 0 ? (
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                            <XAxis
                                                dataKey="date"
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
                                            <Line
                                                type="monotone"
                                                dataKey="value"
                                                stroke={selectedConfig?.color || '#3b82f6'}
                                                strokeWidth={3}
                                                dot={{ fill: '#0f172a', stroke: selectedConfig?.color || '#3b82f6', strokeWidth: 2, r: 4 }}
                                                activeDot={{ r: 6, strokeWidth: 0, fill: selectedConfig?.color || '#3b82f6' }}
                                                animationDuration={1500}
                                            />
                                        </LineChart>
                                    </ResponsiveContainer>
                                ) : (
                                    <div className="h-full flex flex-col items-center justify-center text-slate-500 gap-3">
                                        <Activity className="w-8 h-8 opacity-20" />
                                        <p>Not enough data points for this metric</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Snapshot Timeline */}
                    <div className="col-span-12">
                        <div className="glass-premium rounded-2xl p-6 relative overflow-hidden">
                            <div className="absolute bottom-0 right-0 w-40 h-40 bg-purple-500/5 rounded-full blur-3xl -mr-10 -mb-10 pointer-events-none"></div>
                            <h3 className="font-bold text-lg text-white mb-6 font-heading flex items-center gap-2">
                                <History className="w-5 h-5 text-purple-400" />
                                All Snapshots
                            </h3>
                            <div className="space-y-3 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
                                {[...history].reverse().map((snapshot) => (
                                    <div
                                        key={snapshot.id}
                                        className="flex items-center justify-between p-4 bg-slate-900/40 rounded-xl border border-white/5 hover:border-purple-500/30 hover:bg-slate-800/60 transition-all group"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center border border-purple-500/20 group-hover:border-purple-500/40 group-hover:bg-purple-500/20 transition-all">
                                                <Calendar className="w-5 h-5 text-purple-400" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-200 group-hover:text-white transition-colors">
                                                    {new Date(snapshot.timestamp).toLocaleDateString('en-US', {
                                                        year: 'numeric', month: 'long', day: 'numeric'
                                                    })}
                                                </p>
                                                <p className="text-xs text-slate-500 group-hover:text-slate-400 transition-colors font-mono mt-0.5">
                                                    <span className="text-blue-400">{snapshot.weight}kg</span> • BP: <span className="text-violet-400">{snapshot.systolicBP}/{snapshot.diastolicBP}</span> • HR: <span className="text-pink-400">{snapshot.heartRate}bpm</span>
                                                </p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => onDeleteSnapshot(snapshot.id)}
                                            className="p-2 text-slate-600 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                                            title="Delete snapshot"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </motion.div>
    );
}
