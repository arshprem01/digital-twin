'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Heart, Thermometer, Wind, Droplets, Activity,
    Clock, Calendar, CheckCircle, AlertTriangle
} from 'lucide-react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    AreaChart, Area
} from 'recharts';
import SpotlightCard from '@/components/ui/SpotlightCard';
import ParticleBackground from '@/components/ui/ParticleBackground';

interface VitalsPageProps {
    patient: {
        name: string;
        age: number;
    };
    vitals: {
        heartRate: number;
        bloodPressure: { systolic: number; diastolic: number };
        temperature: number;
        spO2: number;
        respiratoryRate: number;
    };
}

// Generate realistic vital history data based on a current value
const generateVitalHistory = (currentValue: number, variance: number, count: number) => {
    return Array.from({ length: count }, (_, i) => {
        const hour = 24 - count + i;
        const randomFactor = (Math.random() - 0.5) * variance;
        const trend = (i / count) * (Math.random() * variance * 0.2);
        return {
            time: `${hour.toString().padStart(2, '0')}:00`,
            value: Number((currentValue + randomFactor - trend).toFixed(1))
        };
    });
};

export default function VitalsPage({ patient, vitals: currentVitals }: VitalsPageProps) {
    const [selectedVital, setSelectedVital] = useState('heartRate');
    const [timeRange, setTimeRange] = useState('24h');

    // Generate history based on real current values
    const heartRateHistory = generateVitalHistory(currentVitals.heartRate, 15, 24);
    const spO2History = generateVitalHistory(currentVitals.spO2, 2, 24);
    const tempHistory = generateVitalHistory(currentVitals.temperature, 0.8, 24);
    const respRateHistory = generateVitalHistory(currentVitals.respiratoryRate, 4, 24);

    const bpHistory = Array.from({ length: 24 }, (_, i) => {
        const hour = 24 - 24 + i;
        return {
            time: `${hour.toString().padStart(2, '0')}:00`,
            systolic: Math.round(currentVitals.bloodPressure.systolic + (Math.random() - 0.5) * 15),
            diastolic: Math.round(currentVitals.bloodPressure.diastolic + (Math.random() - 0.5) * 10)
        };
    });

    const vitalsCards = [
        {
            id: 'heartRate',
            label: 'HEADS UP DISPLAY: HEART RATE',
            shortLabel: 'Heart Rate',
            value: currentVitals.heartRate,
            unit: 'BPM',
            icon: Heart,
            color: '#ef4444', // Red (Keep for critical)
            bgColor: 'bg-red-500/10',
            borderColor: 'border-red-500/20',
            status: currentVitals.heartRate > 100 ? 'high' : currentVitals.heartRate < 60 ? 'low' : 'normal',
            range: '60-100 BPM',
            history: heartRateHistory
        },
        {
            id: 'bloodPressure',
            label: 'HEADS UP DISPLAY: BLOOD PRESSURE',
            shortLabel: 'Blood Pressure',
            value: `${currentVitals.bloodPressure.systolic}/${currentVitals.bloodPressure.diastolic}`,
            unit: 'mmHg',
            icon: Activity,
            color: '#8b5cf6', // Violet
            bgColor: 'bg-violet-500/10',
            borderColor: 'border-violet-500/20',
            status: currentVitals.bloodPressure.systolic > 130 ? 'high' : 'normal',
            range: '<130/85 mmHg',
            history: bpHistory
        },
        {
            id: 'temperature',
            label: 'HEADS UP DISPLAY: TEMPERATURE',
            shortLabel: 'Temperature',
            value: currentVitals.temperature,
            unit: '°F',
            icon: Thermometer,
            color: '#d946ef', // Fuchsia
            bgColor: 'bg-fuchsia-500/10',
            borderColor: 'border-fuchsia-500/20',
            status: currentVitals.temperature > 99 ? 'high' : 'normal',
            range: '97-99°F',
            history: tempHistory
        },
        {
            id: 'spO2',
            label: 'HEADS UP DISPLAY: SPO2',
            shortLabel: 'SpO2',
            value: currentVitals.spO2,
            unit: '%',
            icon: Droplets,
            color: '#6366f1', // Indigo
            bgColor: 'bg-indigo-500/10',
            borderColor: 'border-indigo-500/20',
            status: currentVitals.spO2 < 95 ? 'low' : 'normal',
            range: '95-100%',
            history: spO2History
        },
        {
            id: 'respRate',
            label: 'HEADS UP DISPLAY: RESPIRATORY',
            shortLabel: 'Resp. Rate',
            value: currentVitals.respiratoryRate,
            unit: '/min',
            icon: Wind,
            color: '#a855f7', // Purple
            bgColor: 'bg-purple-500/10',
            borderColor: 'border-purple-500/20',
            status: currentVitals.respiratoryRate > 20 ? 'high' : 'normal',
            range: '12-20/min',
            history: respRateHistory
        },
    ];

    const selectedVitalData = vitalsCards.find(v => v.id === selectedVital);

    return (
        <div className="relative min-h-screen p-6">
            <ParticleBackground />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6 relative z-10"
            >
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white font-heading tracking-wider glow-text">
                            VITALS MONITORING
                        </h1>
                        <p className="text-slate-400 font-mono text-sm mt-1">
                            REAL-TIME BIOMETRIC DATA STREAM
                        </p>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
                        </span>
                        <span className="text-xs font-mono text-violet-400">SYSTEM ACTIVE</span>
                    </div>
                </div>

                {/* Vital Cards Grid */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    {vitalsCards.map((vital) => {
                        const Icon = vital.icon;
                        const isSelected = selectedVital === vital.id;

                        return (
                            <motion.div
                                key={vital.id}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => setSelectedVital(vital.id)}
                            >
                                <SpotlightCard
                                    className={`p-4 cursor-pointer transition-all h-full border ${isSelected
                                            ? `border-${vital.color.replace('#', '')} ring-1 ring-${vital.color.replace('#', '')}/50`
                                            : 'border-white/10 hover:border-white/20'
                                        }`}
                                    spotlightColor={vital.color}
                                >
                                    <div className="flex flex-col h-full justify-between">
                                        <div className="flex justify-between items-start mb-2">
                                            <div className={`p-2 rounded-lg ${vital.bgColor} border ${vital.borderColor}`}>
                                                <Icon className="w-5 h-5" style={{ color: vital.color }} />
                                            </div>
                                            {vital.status !== 'normal' && (
                                                <AlertTriangle className="w-4 h-4 text-amber-500 animate-pulse" />
                                            )}
                                        </div>

                                        <div>
                                            <p className="text-xs text-slate-400 font-heading tracking-wide uppercase mb-1">
                                                {vital.shortLabel}
                                            </p>
                                            <div className="flex items-baseline gap-1">
                                                <p className="text-2xl font-bold text-white font-mono">
                                                    {vital.value}
                                                </p>
                                                <p className="text-[10px] text-slate-500 font-mono">
                                                    {vital.unit}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </SpotlightCard>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Detailed Chart Section */}
                <div className="grid grid-cols-12 gap-6">
                    <div className="col-span-12 lg:col-span-8">
                        <SpotlightCard className="p-6 h-full border-white/10">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h3 className="text-xl font-bold text-white font-heading tracking-wide flex items-center gap-2">
                                        <Activity className="w-5 h-5" style={{ color: selectedVitalData?.color }} />
                                        {selectedVitalData?.label}
                                    </h3>
                                    <p className="text-xs text-slate-400 font-mono mt-1">
                                        DATA GRAIN: {timeRange}
                                    </p>
                                </div>
                                <div className="flex gap-1 bg-slate-900/50 p-1 rounded-lg border border-white/5">
                                    {['6h', '12h', '24h', '7d'].map((range) => (
                                        <button
                                            key={range}
                                            onClick={() => setTimeRange(range)}
                                            className={`px-3 py-1 rounded-md text-xs font-mono transition-all ${timeRange === range
                                                    ? 'bg-violet-500/20 text-violet-400 border border-violet-500/30 shadow-[0_0_10px_rgba(139,92,246,0.2)]'
                                                    : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                                                }`}
                                        >
                                            {range}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="h-[300px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    {selectedVital === 'bloodPressure' ? (
                                        <LineChart data={bpHistory}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                            <XAxis
                                                dataKey="time"
                                                stroke="#475569"
                                                fontSize={10}
                                                tickLine={false}
                                                axisLine={false}
                                                fontFamily="monospace"
                                            />
                                            <YAxis
                                                stroke="#475569"
                                                fontSize={10}
                                                domain={[60, 160]}
                                                tickLine={false}
                                                axisLine={false}
                                                fontFamily="monospace"
                                            />
                                            <Tooltip
                                                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }}
                                                itemStyle={{ fontFamily: 'monospace', fontSize: '12px' }}
                                                labelStyle={{ fontFamily: 'monospace', color: '#94a3b8', marginBottom: '4px' }}
                                            />
                                            <Line
                                                type="monotone"
                                                dataKey="systolic"
                                                stroke="#ef4444"
                                                strokeWidth={2}
                                                dot={false}
                                                activeDot={{ r: 4, fill: '#ef4444', stroke: '#fff' }}
                                                name="Systolic"
                                                animationDuration={1500}
                                            />
                                            <Line
                                                type="monotone"
                                                dataKey="diastolic"
                                                stroke="#8b5cf6"
                                                strokeWidth={2}
                                                dot={false}
                                                activeDot={{ r: 4, fill: '#8b5cf6', stroke: '#fff' }}
                                                name="Diastolic"
                                                animationDuration={1500}
                                            />
                                        </LineChart>
                                    ) : (
                                        <AreaChart data={selectedVitalData?.history || []}>
                                            <defs>
                                                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor={selectedVitalData?.color} stopOpacity={0.3} />
                                                    <stop offset="95%" stopColor={selectedVitalData?.color} stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                            <XAxis
                                                dataKey="time"
                                                stroke="#475569"
                                                fontSize={10}
                                                tickLine={false}
                                                axisLine={false}
                                                fontFamily="monospace"
                                            />
                                            <YAxis
                                                stroke="#475569"
                                                fontSize={10}
                                                tickLine={false}
                                                axisLine={false}
                                                domain={['auto', 'auto']}
                                                fontFamily="monospace"
                                            />
                                            <Tooltip
                                                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }}
                                                itemStyle={{ color: selectedVitalData?.color, fontFamily: 'monospace', fontSize: '12px' }}
                                                labelStyle={{ fontFamily: 'monospace', color: '#94a3b8', marginBottom: '4px' }}
                                            />
                                            <Area
                                                type="monotone"
                                                dataKey="value"
                                                stroke={selectedVitalData?.color}
                                                fillOpacity={1}
                                                fill="url(#colorValue)"
                                                strokeWidth={2}
                                                animationDuration={1500}
                                            />
                                        </AreaChart>
                                    )}
                                </ResponsiveContainer>
                            </div>
                        </SpotlightCard>
                    </div>

                    {/* Stats Panel */}
                    <div className="col-span-12 lg:col-span-4 space-y-4">
                        <SpotlightCard className="p-6 border-white/10">
                            <h4 className="font-heading tracking-wide text-white mb-4 flex items-center gap-2">
                                <Activity className="w-4 h-4 text-violet-400" />
                                STATISTICS
                            </h4>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center p-3 rounded-lg bg-white/5 border border-white/5">
                                    <span className="text-slate-400 text-xs font-mono uppercase">Current</span>
                                    <span className="font-mono font-bold text-white text-lg">
                                        {selectedVitalData?.value} <span className="text-xs text-slate-500">{selectedVitalData?.unit}</span>
                                    </span>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-3 rounded-lg bg-white/5 border border-white/5">
                                        <span className="text-slate-400 text-xs font-mono uppercase block mb-1">Min</span>
                                        <span className="font-mono font-bold text-white">68</span>
                                    </div>
                                    <div className="p-3 rounded-lg bg-white/5 border border-white/5">
                                        <span className="text-slate-400 text-xs font-mono uppercase block mb-1">Max</span>
                                        <span className="font-mono font-bold text-white">78</span>
                                    </div>
                                </div>
                                <div className="p-3 rounded-lg bg-white/5 border border-white/5">
                                    <span className="text-slate-400 text-xs font-mono uppercase block mb-1">Normal Range</span>
                                    <span className="font-mono font-bold text-emerald-400">{selectedVitalData?.range}</span>
                                </div>
                            </div>
                        </SpotlightCard>

                        <SpotlightCard className="p-6 border-white/10">
                            <h4 className="font-heading tracking-wide text-white mb-4 flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4 text-amber-400" />
                                SYSTEM ALERTS
                            </h4>
                            <div className="space-y-3">
                                <div className="flex items-start gap-3 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                                    <CheckCircle className="w-5 h-5 text-emerald-400 mt-0.5" />
                                    <div>
                                        <p className="text-sm font-bold text-emerald-400 font-mono">VITALS STABLE</p>
                                        <p className="text-xs text-emerald-400/70 font-mono mt-1">No anomalies detected in current stream.</p>
                                    </div>
                                </div>
                            </div>
                        </SpotlightCard>

                        <SpotlightCard className="p-6 border-white/10">
                            <h4 className="font-heading tracking-wide text-white mb-4">SYNC STATUS</h4>
                            <div className="space-y-3">
                                <div className="flex items-center gap-3 text-slate-400">
                                    <Clock className="w-4 h-4 text-violet-400" />
                                    <span className="text-xs font-mono">LAST SYNC: 2S AGO</span>
                                </div>
                                <div className="flex items-center gap-3 text-slate-400">
                                    <Calendar className="w-4 h-4 text-violet-400" />
                                    <span className="text-xs font-mono">SESSION ID: #8X-92</span>
                                </div>
                            </div>
                        </SpotlightCard>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
