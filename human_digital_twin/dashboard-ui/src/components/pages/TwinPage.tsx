'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    User, Activity, Smartphone, Watch, ChevronRight, ChevronLeft,
    Check, Calendar, Ruler, Scale, Droplets, Cigarette, Wine, Moon,
    Shield, ArrowLeft, LayoutGrid, PenTool, Link as LinkIcon, Pill
} from 'lucide-react';
import { useUserContext } from '@/hooks/useUserContext';
import { useHealthData } from '@/hooks/useHealthData';
import Image from 'next/image';

// --- Manual Input Components (from ProfilePage) ---

interface StepProps {
    data: any;
    update: (field: string, value: any) => void;
    toggleArray: (field: string, item: string) => void;
}

const PersonalInfoStep = ({ data, update }: StepProps) => (
    <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1 uppercase tracking-wider">First Name</label>
                <input
                    type="text"
                    value={data.firstName || ''}
                    onChange={(e) => update('firstName', e.target.value)}
                    className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-white shadow-sm placeholder:text-slate-600"
                    placeholder="John"
                />
            </div>
            <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1 uppercase tracking-wider">Last Name</label>
                <input
                    type="text"
                    value={data.lastName || ''}
                    onChange={(e) => update('lastName', e.target.value)}
                    className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-white shadow-sm placeholder:text-slate-600"
                    placeholder="Doe"
                />
            </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1 uppercase tracking-wider">
                    <Calendar className="inline w-3 h-3 mr-1" /> Date of Birth
                </label>
                <input
                    type="date"
                    value={data.dateOfBirth || ''}
                    onChange={(e) => update('dateOfBirth', e.target.value)}
                    className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-white shadow-sm"
                />
            </div>
            <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1 uppercase tracking-wider">Gender</label>
                <select
                    value={data.gender || ''}
                    onChange={(e) => update('gender', e.target.value)}
                    className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-white shadow-sm"
                >
                    <option value="">Select...</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                </select>
            </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
            <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1 uppercase tracking-wider">
                    <Ruler className="inline w-3 h-3 mr-1" /> Height (cm)
                </label>
                <input
                    type="number"
                    value={data.height || ''}
                    onChange={(e) => update('height', Number(e.target.value))}
                    className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-white shadow-sm"
                />
            </div>
            <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1 uppercase tracking-wider">
                    <Scale className="inline w-3 h-3 mr-1" /> Weight (kg)
                </label>
                <input
                    type="number"
                    value={data.weight || ''}
                    onChange={(e) => update('weight', Number(e.target.value))}
                    className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-white shadow-sm"
                />
            </div>
            <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1 uppercase tracking-wider">
                    <Droplets className="inline w-3 h-3 mr-1" /> Blood Type
                </label>
                <select
                    value={data.bloodType || ''}
                    onChange={(e) => update('bloodType', e.target.value)}
                    className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-white shadow-sm"
                >
                    <option value="">Select...</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                </select>
            </div>
        </div>

        {/* Calculated BMI Display */}
        {data.height && data.weight && (
            <div className="bg-white/5 rounded-xl p-4 border border-white/10 flex justify-between items-center">
                <div>
                    <span className="block text-xs text-slate-400 uppercase tracking-wider">Calculated BMI</span>
                    <span className="text-sm text-slate-300">
                        {(() => {
                            const bmi = data.weight / ((data.height / 100) ** 2);
                            if (bmi < 18.5) return 'Underweight';
                            if (bmi < 25) return 'Normal weight';
                            if (bmi < 30) return 'Overweight';
                            return 'Obese';
                        })()}
                    </span>
                </div>
                <span className="text-2xl font-bold text-cyan-400">
                    {(data.weight / ((data.height / 100) ** 2)).toFixed(1)}
                </span>
            </div>
        )}
    </div>
);

const HealthMetricsStep = ({ data, update }: StepProps) => (
    <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
            <div className="bg-red-500/10 rounded-xl p-4 border border-red-500/20">
                <label className="block text-xs font-semibold text-red-400 mb-1 uppercase">Blood Pressure</label>
                <div className="flex items-center gap-2">
                    <input
                        type="number"
                        value={data.systolicBP || ''}
                        onChange={(e) => update('systolicBP', Number(e.target.value))}
                        className="w-20 px-3 py-2 bg-black/20 border border-red-500/30 rounded-lg text-white text-center shadow-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                        placeholder="120"
                    />
                    <span className="text-slate-400">/</span>
                    <input
                        type="number"
                        value={data.diastolicBP || ''}
                        onChange={(e) => update('diastolicBP', Number(e.target.value))}
                        className="w-20 px-3 py-2 bg-black/20 border border-red-500/30 rounded-lg text-white text-center shadow-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                        placeholder="80"
                    />
                    <span className="text-slate-500 text-xs">mmHg</span>
                </div>
            </div>
            <div className="bg-cyan-500/10 rounded-xl p-4 border border-cyan-500/20">
                <label className="block text-xs font-semibold text-cyan-400 mb-1 uppercase">Heart Rate</label>
                <div className="flex items-center gap-2">
                    <input
                        type="number"
                        value={data.heartRate || ''}
                        onChange={(e) => update('heartRate', Number(e.target.value))}
                        className="w-24 px-3 py-2 bg-black/20 border border-cyan-500/30 rounded-lg text-white text-center shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
                        placeholder="72"
                    />
                    <span className="text-slate-500 text-xs">bpm</span>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
            <div className="bg-sky-500/10 rounded-xl p-4 border border-sky-500/20">
                <label className="block text-xs font-semibold text-sky-400 mb-1 uppercase">Fasting Glucose</label>
                <div className="flex items-center gap-2">
                    <input
                        type="number"
                        value={data.fastingGlucose || ''}
                        onChange={(e) => update('fastingGlucose', Number(e.target.value))}
                        className="w-24 px-3 py-2 bg-black/20 border border-sky-500/30 rounded-lg text-white text-center shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
                        placeholder="95"
                    />
                    <span className="text-slate-500 text-xs">mg/dL</span>
                </div>
            </div>
            <div className="bg-indigo-500/10 rounded-xl p-4 border border-indigo-500/20">
                <label className="block text-xs font-semibold text-indigo-400 mb-1 uppercase">HbA1c</label>
                <div className="flex items-center gap-2">
                    <input
                        type="number"
                        step="0.1"
                        value={data.hba1c || ''}
                        onChange={(e) => update('hba1c', Number(e.target.value))}
                        className="w-24 px-3 py-2 bg-black/20 border border-indigo-500/30 rounded-lg text-white text-center shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                        placeholder="5.5"
                    />
                    <span className="text-slate-500 text-xs">%</span>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
            <div className="bg-orange-500/10 rounded-xl p-4 border border-orange-500/20">
                <label className="block text-xs font-semibold text-orange-400 mb-1 uppercase">Total Cholesterol</label>
                <div className="flex items-center gap-2">
                    <input
                        type="number"
                        value={data.cholesterol || ''}
                        onChange={(e) => update('cholesterol', Number(e.target.value))}
                        className="w-full px-3 py-2 bg-black/20 border border-orange-500/30 rounded-lg text-white text-center shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                        placeholder="180"
                    />
                    <span className="text-slate-500 text-xs">mg/dL</span>
                </div>
            </div>
            <div className="bg-green-500/10 rounded-xl p-4 border border-green-500/20">
                <label className="block text-xs font-semibold text-green-400 mb-1 uppercase">HDL (Good)</label>
                <div className="flex items-center gap-2">
                    <input
                        type="number"
                        value={data.hdl || ''}
                        onChange={(e) => update('hdl', Number(e.target.value))}
                        className="w-full px-3 py-2 bg-black/20 border border-green-500/30 rounded-lg text-white text-center shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                        placeholder="55"
                    />
                    <span className="text-slate-500 text-xs">mg/dL</span>
                </div>
            </div>
            <div className="bg-red-500/10 rounded-xl p-4 border border-red-500/20">
                <label className="block text-xs font-semibold text-red-400 mb-1 uppercase">LDL (Bad)</label>
                <div className="flex items-center gap-2">
                    <input
                        type="number"
                        value={data.ldl || ''}
                        onChange={(e) => update('ldl', Number(e.target.value))}
                        className="w-full px-3 py-2 bg-black/20 border border-red-500/30 rounded-lg text-white text-center shadow-sm focus:outline-none focus:ring-2 focus:ring-red-400"
                        placeholder="100"
                    />
                    <span className="text-slate-500 text-xs">mg/dL</span>
                </div>
            </div>
        </div>
    </div>
);

const LifestyleStep = ({ data, update }: StepProps) => (
    <div className="space-y-6">
        <label className="text-slate-400 text-sm">Daily habits and routines</label>
        <div className="grid grid-cols-2 gap-4">
            <div className="glass-subtle p-4 rounded-xl flex flex-col gap-2 border border-white/5">
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-300">
                    <Cigarette className="w-4 h-4 text-slate-500" /> Smoking Status
                </label>
                <select
                    value={data.smokingStatus || 'never'}
                    onChange={(e) => update('smokingStatus', e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                >
                    <option value="never">Never Smoked</option>
                    <option value="former">Former Smoker</option>
                    <option value="current">Current Smoker</option>
                </select>
            </div>
            <div className="glass-subtle p-4 rounded-xl flex flex-col gap-2 border border-white/5">
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-300">
                    <Wine className="w-4 h-4 text-slate-500" /> Alcohol Consumption
                </label>
                <select
                    value={data.alcoholConsumption || 'none'}
                    onChange={(e) => update('alcoholConsumption', e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                >
                    <option value="none">None</option>
                    <option value="occasional">Occasional</option>
                    <option value="moderate">Moderate</option>
                    <option value="heavy">Heavy</option>
                </select>
            </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
            <div className="glass-subtle p-4 rounded-xl flex flex-col gap-2 border border-white/5">
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-300">
                    <Activity className="w-4 h-4 text-slate-500" /> Exercise Frequency
                </label>
                <select
                    value={data.exerciseFrequency || 'sedentary'}
                    onChange={(e) => update('exerciseFrequency', e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                >
                    <option value="sedentary">Sedentary (Little/no exercise)</option>
                    <option value="light">Light (1-3 days/week)</option>
                    <option value="moderate">Moderate (3-5 days/week)</option>
                    <option value="active">Active (Daily)</option>
                </select>
            </div>
            <div className="glass-subtle p-4 rounded-xl flex flex-col gap-2 border border-white/5">
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-300">
                    <Droplets className="w-4 h-4 text-slate-500" /> Diet Type
                </label>
                <select
                    value={data.dietType || 'balanced'}
                    onChange={(e) => update('dietType', e.target.value)}
                    className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                >
                    <option value="balanced">Balanced</option>
                    <option value="vegetarian">Vegetarian</option>
                    <option value="vegan">Vegan</option>
                    <option value="keto">Keto</option>
                    <option value="paleo">Paleo</option>
                </select>
            </div>
        </div>

        <div className="glass-subtle p-4 rounded-xl space-y-4 border border-white/5">
            <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-300">
                    <Moon className="w-4 h-4 text-blue-400" /> Average Sleep (hours/night)
                </label>
                <span className="text-blue-400 font-bold">{data.sleepHours || 7} hours</span>
            </div>
            <input
                type="range"
                min="4"
                max="12"
                step="0.5"
                value={data.sleepHours || 7}
                onChange={(e) => update('sleepHours', Number(e.target.value))}
                className="w-full accent-cyan-500 h-2 bg-slate-700 rounded-full appearance-none cursor-pointer"
            />
        </div>
        <div className="glass-subtle p-4 rounded-xl flex flex-col gap-2 border border-white/5">
            <label className="flex items-center gap-2 text-sm font-semibold text-slate-300">
                <Shield className="w-4 h-4 text-slate-500" /> Stress Level
            </label>
            <select
                value={data.stressLevel || 'moderate'}
                onChange={(e) => update('stressLevel', e.target.value)}
                className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
                <option value="low">Low</option>
                <option value="moderate">Moderate</option>
                <option value="high">High</option>
                <option value="severe">Severe</option>
            </select>
        </div>
    </div>
);

const MedicalHistoryStep = ({ data, toggleArray }: StepProps) => {
    const conditions = ['Diabetes', 'Hypertension', 'Asthma', 'Heart Disease', 'Arthritis', 'Anxiety', 'Depression', 'Migraine'];
    const allergies = ['Penicillin', 'Peanuts', 'Latex', 'Dust', 'Pollen', 'Shellfish'];

    return (
        <div className="space-y-6">
            <div>
                <label className="block text-xs font-semibold text-slate-400 mb-3 uppercase tracking-wider">Known Conditions</label>
                <div className="flex flex-wrap gap-2">
                    {conditions.map(c => (
                        <button
                            key={c}
                            onClick={() => toggleArray('conditions', c)}
                            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${(data.conditions || []).includes(c)
                                ? 'bg-cyan-600 text-white shadow-md shadow-cyan-500/20'
                                : 'bg-white/5 border border-white/10 text-slate-400 hover:border-cyan-400/50 hover:text-white'
                                }`}
                        >
                            {c}
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <label className="block text-xs font-semibold text-slate-400 mb-3 uppercase tracking-wider">Allergies</label>
                <div className="flex flex-wrap gap-2">
                    {allergies.map(a => (
                        <button
                            key={a}
                            onClick={() => toggleArray('allergies', a)}
                            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${(data.allergies || []).includes(a)
                                ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20'
                                : 'bg-white/5 border border-white/10 text-slate-400 hover:border-rose-400/50 hover:text-white'
                                }`}
                        >
                            {a}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};


// --- Main TwinPage Component ---

// --- Views defined outside to prevent re-creation on render ---

const SelectionView = ({ setMode }: { setMode: (mode: 'manual' | 'connect') => void }) => (
    <div className="flex flex-col items-center justify-center h-[70vh] gap-8">
        <h1 className="text-4xl font-bold text-white mb-8 tracking-tight">Create Your Digital Twin</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl px-4">
            {/* Manual Input Card */}
            <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setMode('manual')}
                className="group relative flex flex-col items-center p-8 bg-zinc-900 border border-zinc-800 rounded-3xl hover:border-cyan-500/50 hover:bg-zinc-800 transition-all duration-300 shadow-2xl overflow-hidden text-left"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <PenTool className="w-8 h-8 text-cyan-400" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Manual Entry</h2>
                <p className="text-slate-400 text-center">
                    Manually enter your health metrics, vitals, and lifestyle habits to create your profile.
                </p>
                <div className="mt-8 flex items-center gap-2 text-cyan-400 font-semibold group-hover:gap-4 transition-all">
                    Start Profile <ChevronRight className="w-4 h-4" />
                </div>
            </motion.button>

            {/* Connect Device Card */}
            <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setMode('connect')}
                className="group relative flex flex-col items-center p-8 bg-zinc-900 border border-zinc-800 rounded-3xl hover:border-emerald-500/50 hover:bg-zinc-800 transition-all duration-300 shadow-2xl overflow-hidden text-left"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-teal-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <LinkIcon className="w-8 h-8 text-emerald-400" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Connect Device</h2>
                <p className="text-slate-400 text-center">
                    Sync your data from Apple Health, Fitbit, Garmin, or Google Fit automatically.
                </p>
                <div className="mt-8 flex items-center gap-2 text-emerald-400 font-semibold group-hover:gap-4 transition-all">
                    Connect Now <ChevronRight className="w-4 h-4" />
                </div>
            </motion.button>
        </div>
    </div>
);

const ConnectDeviceView = ({
    setMode,
    providers,
    handleConnect,
    deviceStatus,
    connecting
}: {
    setMode: (mode: 'selection') => void,
    providers: any[],
    handleConnect: (id: string) => void,
    deviceStatus: any,
    connecting: string | null
}) => (
    <div className="max-w-xl mx-auto py-12">
        <button
            onClick={() => setMode('selection')}
            className="flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors"
        >
            <ArrowLeft className="w-4 h-4" /> Back to Selection
        </button>

        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-8 rounded-3xl border border-white/10"
        >
            <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                    <Watch className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-white">Connect Device</h2>
                    <p className="text-slate-400">Select a provider to sync your health data</p>
                </div>
            </div>

            <div className="space-y-4">
                {providers.map((provider) => {
                    const Icon = provider.icon;
                    const isConnected = deviceStatus?.provider === provider.id;
                    const isLoading = connecting === provider.id;

                    return (
                        <button
                            key={provider.id}
                            onClick={() => handleConnect(provider.id)}
                            disabled={isConnected || isLoading || !!(deviceStatus?.status && deviceStatus.status === 'connected')}
                            className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${isConnected
                                ? 'bg-emerald-500/10 border-emerald-500/50 cursor-default'
                                : 'bg-zinc-800/50 border-zinc-700 hover:border-emerald-500/50 hover:bg-zinc-800'
                                }`}
                        >
                            <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${provider.color}`}>
                                    <Icon className="w-5 h-5" />
                                </div>
                                <div className="text-left">
                                    <p className="font-semibold text-white">{provider.name}</p>
                                    <p className="text-xs text-zinc-400">
                                        {isConnected ? 'Connected' : 'Click to sync'}
                                    </p>
                                </div>
                            </div>
                            {isConnected ? (
                                <Check className="w-5 h-5 text-emerald-500" />
                            ) : isLoading ? (
                                <div className="w-5 h-5 border-2 border-zinc-500 border-t-white rounded-full animate-spin" />
                            ) : null}
                        </button>
                    );
                })}
            </div>

            <p className="mt-8 text-xs text-center text-zinc-500">
                Redirecting to provider via OAuth 2.0. Health data is encrypted end-to-end.
            </p>
        </motion.div>
    </div>
);

const ManualInputView = ({
    setMode,
    steps,
    currentStep,
    setCurrentStep,
    formData,
    handleUpdate,
    toggleArrayItem,
    handleSubmit,
    isSubmitting
}: {
    setMode: (mode: 'selection') => void,
    steps: any[],
    currentStep: number,
    setCurrentStep: React.Dispatch<React.SetStateAction<number>>,
    formData: any,
    handleUpdate: (field: string, value: any) => void,
    toggleArrayItem: (field: string, item: string) => void,
    handleSubmit: () => void,
    isSubmitting: boolean
}) => {
    const CurrentComponent = steps[currentStep - 1].component;

    return (
        <div className="max-w-4xl mx-auto py-8">
            <button
                onClick={() => setMode('selection')}
                className="flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors"
            >
                <ArrowLeft className="w-4 h-4" /> Back to Selection
            </button>

            {/* Header */}
            <div className="text-center space-y-2 mb-8">
                <h1 className="text-3xl font-bold text-white">
                    Create Your Profile
                </h1>
                <p className="text-slate-400">
                    Complete your health profile to create your digital twin
                </p>
            </div>

            {/* Stepper */}
            <div className="flex justify-center mb-8">
                <div className="flex items-center w-full max-w-2xl justify-between px-10">
                    {steps.map((step, index) => (
                        <div key={step.id} className="flex items-center relative">
                            <div className={`
                                z-10 relative w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300
                                ${currentStep === step.id ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-500/30 ring-4 ring-cyan-900/50' :
                                    currentStep > step.id ? 'bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white' : 'bg-slate-800 text-slate-500 border border-slate-700'}
                            `}>
                                {currentStep > step.id ? <Check className="w-5 h-5" /> : step.id}
                                <span className={`absolute -bottom-8 text-xs font-medium whitespace-nowrap ${currentStep === step.id ? 'text-cyan-400' : 'text-slate-500'}`}>
                                    {step.title}
                                </span>
                            </div>
                            {index < steps.length - 1 && (
                                <div className={`absolute top-1/2 left-10 w-[calc(100vw/5)] max-w-[150px] h-0.5 -translate-y-1/2 transition-colors duration-500 ${currentStep > step.id ? 'bg-gradient-to-r from-violet-500 to-fuchsia-600' : 'bg-slate-800'}`} />
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="glass-card p-8 rounded-2xl border border-white/10 min-h-[500px]"
            >
                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2 border-b border-white/5 pb-4">
                    {steps[currentStep - 1].title}
                    <span className="text-sm font-normal text-slate-400 ml-auto">Step {currentStep} of {steps.length}</span>
                </h2>

                <CurrentComponent
                    data={formData}
                    update={handleUpdate}
                    toggleArray={toggleArrayItem}
                />

                <div className="mt-8 flex justify-between pt-6 border-t border-white/5">
                    <button
                        onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
                        disabled={currentStep === 1}
                        className="px-6 py-2.5 rounded-xl font-medium text-slate-400 hover:bg-white/5 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        &lt; Previous
                    </button>

                    {currentStep < steps.length ? (
                        <button
                            onClick={() => setCurrentStep(prev => Math.min(steps.length, prev + 1))}
                            className="flex items-center gap-2 px-6 py-2.5 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl font-medium shadow-lg shadow-cyan-500/20 transition-all hover:translate-y-[-1px]"
                        >
                            Next <ChevronRight className="w-4 h-4" />
                        </button>
                    ) : (
                        <button
                            onClick={handleSubmit}
                            disabled={isSubmitting}
                            className="flex items-center gap-2 px-8 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-medium shadow-lg shadow-emerald-500/20 transition-all hover:translate-y-[-1px]"
                        >
                            <div className="w-10 h-10 rounded-full bg-emerald-400/20 flex items-center justify-center animate-pulse">
                                <Check className="w-6 h-6 text-emerald-400" />
                            </div>
                            Complete
                        </button>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default function TwinPage() {
    const [mode, setMode] = useState<'selection' | 'manual' | 'connect'>('selection');

    // Manual Input State
    const { activeUser, createUser, updateUser } = useUserContext();
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState<any>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Connect Device State
    const providers = [
        { id: 'apple', name: 'Apple Health', icon: Activity, color: 'bg-black text-white' },
        { id: 'fitbit', name: 'Fitbit', icon: Watch, color: 'bg-teal-500 text-white' },
        { id: 'garmin', name: 'Garmin Connect', icon: Watch, color: 'bg-blue-500 text-white' },
        { id: 'google', name: 'Google Fit', icon: Smartphone, color: 'bg-red-500 text-white' },
        { id: 'sandbox', name: 'Sandbox Mode', icon: Activity, color: 'bg-gray-500 text-white' },
    ];
    const [connecting, setConnecting] = useState<string | null>(null);
    const { deviceStatus } = useHealthData();


    useEffect(() => {
        if (activeUser) {
            setFormData(activeUser);
        } else {
            setFormData({
                firstName: '',
                lastName: '',
                height: 170,
                weight: 70,
                conditions: [],
                allergies: []
            });
        }
    }, [activeUser]);

    const handleUpdate = (field: string, value: any) => {
        setFormData((prev: any) => ({ ...prev, [field]: value }));
    };

    const toggleArrayItem = (field: string, item: string) => {
        setFormData((prev: any) => {
            const arr = prev[field] || [];
            if (arr.includes(item)) {
                return { ...prev, [field]: arr.filter((i: string) => i !== item) };
            }
            return { ...prev, [field]: [...arr, item] };
        });
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        try {
            if (activeUser) {
                updateUser(activeUser.id, formData);
            } else {
                await createUser(formData);
            }
            alert('Profile saved successfully!');
            setMode('selection');
        } catch (e) {
            console.error(e);
        }
        setIsSubmitting(false);
    };

    const handleConnect = async (providerId: string) => {
        setConnecting(providerId);
        try {
            const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
            const DUMMY_PATIENT_ID = '00000000-0000-0000-0000-000000000000';
            let endpoint = `${API_BASE}/api/v1/wearables/auth/login/${providerId}?patient_id=${DUMMY_PATIENT_ID}`;

            if (providerId === 'google') {
                endpoint = `${API_BASE}/api/v1/wearable-fit/auth/google`;
            }

            const response = await fetch(endpoint);
            if (!response.ok) {
                const err = await response.json();
                throw new Error(err.detail || 'Failed to initiate connection');
            }
            const data = await response.json();
            if (data.url) {
                window.location.href = data.url;
            }
        } catch (e) {
            console.error(e);
            alert("Failed to connect: " + String(e));
            setConnecting(null);
        }
    };


    const steps = [
        { id: 1, title: 'Personal Info', icon: User, component: PersonalInfoStep },
        { id: 2, title: 'Health Metrics', icon: Activity, component: HealthMetricsStep },
        { id: 3, title: 'Lifestyle', icon: Activity, component: LifestyleStep },
        { id: 4, title: 'Medical History', icon: Pill, component: MedicalHistoryStep },
    ];

    return (
        <div className="min-h-screen">
            <AnimatePresence mode="wait">
                {mode === 'selection' && (
                    <motion.div key="selection" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <SelectionView setMode={setMode} />
                    </motion.div>
                )}
                {mode === 'manual' && (
                    <motion.div key="manual" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <ManualInputView
                            setMode={setMode}
                            steps={steps}
                            currentStep={currentStep}
                            setCurrentStep={setCurrentStep}
                            formData={formData}
                            handleUpdate={handleUpdate}
                            toggleArrayItem={toggleArrayItem}
                            handleSubmit={handleSubmit}
                            isSubmitting={isSubmitting}
                        />
                    </motion.div>
                )}
                {mode === 'connect' && (
                    <motion.div key="connect" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <ConnectDeviceView
                            setMode={setMode}
                            providers={providers}
                            handleConnect={handleConnect}
                            deviceStatus={deviceStatus}
                            connecting={connecting}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
