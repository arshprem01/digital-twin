'use client';

import { motion } from 'framer-motion';
import { Apple, Droplets, Flame } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, Tooltip } from 'recharts';
import SpotlightCard from '@/components/ui/SpotlightCard';

interface NutritionPanelProps {
    calories: { current: number; target: number };
    waterIntake: { current: number; target: number };
    macros: {
        protein: { current: number; target: number };
        carbs: { current: number; target: number };
        fats: { current: number; target: number };
    };
    weeklyData: any[];
}

const MacroRing = ({ label, current, target, color, bgColor }: { label: string, current: number, target: number, color: string, bgColor: string }) => {
    const percentage = Math.min((current / target) * 100, 100);
    const circumference = 2 * Math.PI * 24;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
        <div className="flex flex-col items-center gap-2">
            <div className="relative w-16 h-16 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                    <circle cx="32" cy="32" r="24" stroke="rgba(255,255,255,0.1)" strokeWidth="4" fill="transparent" />
                    <motion.circle
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        cx="32" cy="32" r="24" stroke={color} strokeWidth="4" fill="transparent"
                        strokeDasharray={circumference} strokeLinecap="round"
                    />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-slate-300">
                    {Math.round(percentage)}%
                </div>
            </div>
            <div className="text-center">
                <p className="text-xs font-medium text-slate-400">{label}</p>
                <p className="text-[10px] text-slate-500">{current}/{target}g</p>
            </div>
        </div>
    );
};

export default function NutritionPanel({ calories, waterIntake, macros, weeklyData }: NutritionPanelProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Main Calories Card */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="md:col-span-4 h-full"
            >
                <SpotlightCard className="p-6 relative overflow-hidden h-full" spotlightColor="rgba(59, 130, 246, 0.15)">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider font-heading">Daily Fuel</h3>
                            <p className="text-[11px] text-slate-500 mt-1">Net Calories</p>
                        </div>
                        <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20">
                            <Flame className="w-5 h-5 text-blue-400" />
                        </div>
                    </div>

                    <div className="mb-6">
                        <div className="flex items-baseline gap-2">
                            <span className="text-4xl font-bold text-white font-heading">{calories.current}</span>
                            <span className="text-sm text-slate-500">/ {calories.target} kcal</span>
                        </div>
                        <div className="w-full h-2.5 bg-white/10 rounded-full mt-4 overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${(calories.current / calories.target) * 100}%` }}
                                className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
                        <div>
                            <p className="text-xs text-slate-500 mb-1">Burned</p>
                            <p className="text-lg font-bold text-slate-300">480 <span className="text-[10px] font-normal text-slate-500">kcal</span></p>
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 mb-1">Remaining</p>
                            <p className="text-lg font-bold text-slate-300">{calories.target - calories.current} <span className="text-[10px] font-normal text-slate-500">kcal</span></p>
                        </div>
                    </div>

                    {/* Decorative gradient */}
                    <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl pointer-events-none" />
                </SpotlightCard>
            </motion.div>

            {/* Macros Breakdown */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="md:col-span-5 h-full"
            >
                <SpotlightCard className="p-6 h-full" spotlightColor="rgba(16, 185, 129, 0.15)">
                    <div className="flex justify-between items-start mb-6">
                        <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider font-heading">Macros</h3>
                        <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                            <Apple className="w-5 h-5 text-emerald-400" />
                        </div>
                    </div>

                    <div className="flex justify-between items-center px-4">
                        <MacroRing label="Protein" current={macros.protein.current} target={macros.protein.target} color="#10b981" bgColor="bg-emerald-500/10" />
                        <MacroRing label="Carbs" current={macros.carbs.current} target={macros.carbs.target} color="#3b82f6" bgColor="bg-blue-500/10" />
                        <MacroRing label="Fats" current={macros.fats.current} target={macros.fats.target} color="#ec4899" bgColor="bg-pink-500/10" />
                    </div>
                </SpotlightCard>
            </motion.div>

            {/* Hydration / Weekly */}
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="md:col-span-3 h-full"
            >
                <SpotlightCard className="p-6 flex flex-col justify-between relative overflow-hidden h-full" spotlightColor="rgba(6, 182, 212, 0.15)">
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider font-heading">Hydration</h3>
                            <p className="text-2xl font-bold text-white mt-1 font-heading">
                                {waterIntake.current}L <span className="text-xs font-normal text-slate-500 font-sans">/ {waterIntake.target}L</span>
                            </p>
                        </div>
                        <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
                            <Droplets className="w-5 h-5 text-cyan-400" />
                        </div>
                    </div>

                    <div className="h-28 mt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={weeklyData}>
                                <Tooltip
                                    cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                                    contentStyle={{
                                        backgroundColor: '#000000',
                                        border: '1px solid rgba(255, 255, 255, 0.1)',
                                        borderRadius: '12px',
                                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
                                        color: '#ffffff'
                                    }}
                                    itemStyle={{ color: '#94a3b8' }}
                                    labelStyle={{ color: '#e2e8f0', fontWeight: 600 }}
                                />
                                <Bar dataKey="water" fill="#06b6d4" radius={[6, 6, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Decorative gradient */}
                    <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-cyan-500/20 rounded-full blur-2xl pointer-events-none" />
                </SpotlightCard>
            </motion.div>
        </div>
    );
}
