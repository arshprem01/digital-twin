'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
    Apple, Droplets, Flame, Beef, Wheat, Salad,
    Plus, Search, ChevronRight
} from 'lucide-react';
import {
    PieChart, Pie, Cell, ResponsiveContainer,
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip
} from 'recharts';

interface NutritionPageProps {
    patient: {
        name: string;
        age: number;
        gender: string;
        height: number;
        weight: number;
    };
    nutritionData?: {
        calories: { current: number; target: number };
        waterIntake: { current: number; target: number };
        macros: {
            protein: { current: number; target: number };
            carbs: { current: number; target: number };
            fats: { current: number; target: number };
        };
        weeklyData: any[];
    };
}

export default function NutritionPage({ patient, nutritionData }: NutritionPageProps) {
    const [activeTab, setActiveTab] = useState<'today' | 'weekly' | 'goals'>('today');
    const [searchFood, setSearchFood] = useState('');

    // Fallback data if nutritionData is missing
    const stats = useMemo(() => {
        if (!nutritionData) {
            return {
                calories: { current: 0, target: 2000 },
                water: { current: 0, target: 8 },
                macros: {
                    protein: { current: 0, target: 150 },
                    carbs: { current: 0, target: 250 },
                    fats: { current: 0, target: 70 }
                },
                weekly: []
            };
        }
        return {
            calories: nutritionData.calories,
            water: nutritionData.waterIntake,
            macros: nutritionData.macros,
            weekly: nutritionData.weeklyData
        };
    }, [nutritionData]);

    const macroData = [
        { name: 'Protein', value: stats.macros.protein.current, color: '#4ade80' },
        { name: 'Carbs', value: stats.macros.carbs.current, color: '#60a5fa' },
        { name: 'Fat', value: stats.macros.fats.current, color: '#f472b6' },
    ];

    const suggestions = [
        { food: 'Spinach Salad', reason: 'Rich in iron and vitamin K', calories: 45 },
        { food: 'Greek Yogurt', reason: 'High protein, probiotics', calories: 120 },
        { food: 'Salmon', reason: 'Omega-3 for heart health', calories: 280 },
        { food: 'Quinoa Bowl', reason: 'Complete protein source', calories: 220 },
    ];

    const renderProgressBar = (current: number, target: number, colorClass: string) => {
        const progress = Math.min((current / target) * 100, 100);
        return (
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden mt-2 border border-white/5">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    className={`h-full rounded-full ${colorClass}`}
                />
            </div>
        );
    };

    return (
        <motion.div
            key="nutrition"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
        >
            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {/* Calories */}
                <div className="glass-card rounded-2xl p-4">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 rounded-lg bg-orange-500/10 text-orange-400 border border-orange-500/20">
                            <Flame className="w-4 h-4" />
                        </div>
                        <span className="text-sm text-slate-400">Calories</span>
                    </div>
                    <div className="flex items-end gap-1">
                        <span className="text-xl font-bold text-white font-[Outfit]">{stats.calories.current}</span>
                        <span className="text-xs text-slate-500 mb-1">/ {stats.calories.target}</span>
                    </div>
                    {renderProgressBar(stats.calories.current, stats.calories.target, 'bg-orange-500')}
                </div>

                {/* Protein */}
                <div className="glass-card rounded-2xl p-4">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 rounded-lg bg-green-500/10 text-green-400 border border-green-500/20">
                            <Beef className="w-4 h-4" />
                        </div>
                        <span className="text-sm text-slate-400">Protein</span>
                    </div>
                    <div className="flex items-end gap-1">
                        <span className="text-xl font-bold text-white font-[Outfit]">{stats.macros.protein.current}g</span>
                        <span className="text-xs text-slate-500 mb-1">/ {stats.macros.protein.target}g</span>
                    </div>
                    {renderProgressBar(stats.macros.protein.current, stats.macros.protein.target, 'bg-green-500')}
                </div>

                {/* Carbs */}
                <div className="glass-card rounded-2xl p-4">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                            <Wheat className="w-4 h-4" />
                        </div>
                        <span className="text-sm text-slate-400">Carbs</span>
                    </div>
                    <div className="flex items-end gap-1">
                        <span className="text-xl font-bold text-white font-[Outfit]">{stats.macros.carbs.current}g</span>
                        <span className="text-xs text-slate-500 mb-1">/ {stats.macros.carbs.target}g</span>
                    </div>
                    {renderProgressBar(stats.macros.carbs.current, stats.macros.carbs.target, 'bg-blue-500')}
                </div>

                {/* Fats */}
                <div className="glass-card rounded-2xl p-4">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 rounded-lg bg-pink-500/10 text-pink-400 border border-pink-500/20">
                            <Apple className="w-4 h-4" />
                        </div>
                        <span className="text-sm text-slate-400">Fats</span>
                    </div>
                    <div className="flex items-end gap-1">
                        <span className="text-xl font-bold text-white font-[Outfit]">{stats.macros.fats.current}g</span>
                        <span className="text-xs text-slate-500 mb-1">/ {stats.macros.fats.target}g</span>
                    </div>
                    {renderProgressBar(stats.macros.fats.current, stats.macros.fats.target, 'bg-pink-500')}
                </div>
            </div>

            <div className="grid grid-cols-12 gap-6">
                {/* Main Content Area */}
                <div className="col-span-12 lg:col-span-8 space-y-6">
                    {/* Weekly Chart */}
                    <div className="glass-card rounded-2xl p-6">
                        <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-6">Weekly Hydration</h3>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={stats.weekly}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" horizontal={true} vertical={false} />
                                    <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#000000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#ffffff' }}
                                        cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                    />
                                    <Bar dataKey="water" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Meal Suggestions */}
                    <div className="glass-card rounded-2xl p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider">Recommended</h3>
                            <button className="text-xs text-blue-400 hover:text-blue-300 font-medium">View All</button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {suggestions.map((item, i) => (
                                <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10 hover:border-blue-500/30 hover:bg-white/10 hover:shadow-sm transition-all cursor-pointer group">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 group-hover:bg-blue-500/20 group-hover:text-blue-400 transition-colors">
                                            <Salad className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-white">{item.food}</p>
                                            <p className="text-[10px] text-slate-500">{item.calories} kcal</p>
                                        </div>
                                    </div>
                                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Side Panel */}
                <div className="col-span-12 lg:col-span-4 space-y-6">
                    {/* Macro Distribution */}
                    <div className="glass-card rounded-2xl p-6">
                        <h3 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-4">Macro Balance</h3>
                        <div className="h-48 relative">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={macroData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        dataKey="value"
                                        stroke="none"
                                    >
                                        {macroData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                <span className="text-2xl font-bold text-white font-[Outfit]">100%</span>
                                <span className="text-[10px] text-slate-500">Daily Goal</span>
                            </div>
                        </div>
                        <div className="flex justify-center gap-4 mt-2">
                            {macroData.map((macro) => (
                                <div key={macro.name} className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: macro.color }} />
                                    <span className="text-xs text-slate-400">{macro.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
