'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    User, Heart, Pill, Activity, ChevronRight, ChevronLeft,
    Check, AlertCircle, Scale, Ruler, Calendar, Droplets,
    Cigarette, Wine, Dumbbell, Utensils, Moon, Zap, Shield, Search
} from 'lucide-react';
import { useUserContext } from '@/hooks/useUserContext';

// Animation variants
const fadeIn = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
};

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
    </div>
);

const HealthMetricsStep = ({ data, update }: StepProps) => (
    <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-500/10 rounded-xl p-4 border border-blue-500/20">
                <label className="block text-xs font-semibold text-blue-400 mb-1 uppercase">Blood Pressure</label>
                <div className="flex items-center gap-2">
                    <input
                        type="number"
                        value={data.systolicBP || ''}
                        onChange={(e) => update('systolicBP', Number(e.target.value))}
                        className="w-20 px-3 py-2 bg-black/20 border border-blue-500/30 rounded-lg text-white text-center shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                        placeholder="120"
                    />
                    <span className="text-slate-400">/</span>
                    <input
                        type="number"
                        value={data.diastolicBP || ''}
                        onChange={(e) => update('diastolicBP', Number(e.target.value))}
                        className="w-20 px-3 py-2 bg-black/20 border border-blue-500/30 rounded-lg text-white text-center shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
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
    </div>
);

const LifestyleStep = ({ data, update }: StepProps) => (
    <div className="space-y-6">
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
                    <Wine className="w-4 h-4 text-slate-500" /> Alcohol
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

        <div className="glass-subtle p-4 rounded-xl space-y-4 border border-white/5">
            <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-300">
                    <Moon className="w-4 h-4 text-blue-400" /> Sleep Duration
                </label>
                <span className="text-blue-400 font-bold">{data.sleepHours || 7} hrs</span>
            </div>
            <input
                type="range"
                min="4"
                max="12"
                step="0.5"
                value={data.sleepHours || 7}
                onChange={(e) => update('sleepHours', Number(e.target.value))}
                className="w-full accent-indigo-500 h-2 bg-slate-700 rounded-full appearance-none cursor-pointer"
            />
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

export default function ProfilePage() {
    const { activeUser, createUser, updateUser } = useUserContext();
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState<any>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (activeUser) {
            setFormData(activeUser);
        } else {
            // Default empty state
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
        } catch (e) {
            console.error(e);
        }
        setIsSubmitting(false);
    };

    const steps = [
        { id: 1, title: 'Identity', icon: User, component: PersonalInfoStep },
        { id: 2, title: 'Vitals', icon: Activity, component: HealthMetricsStep },
        { id: 3, title: 'Lifestyle', icon: Dumbbell, component: LifestyleStep },
        { id: 4, title: 'History', icon: Shield, component: MedicalHistoryStep },
    ];

    const CurrentComponent = steps[currentStep - 1].component;

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto space-y-8 p-4">

            {/* Header */}
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold text-white">
                    {activeUser ? 'Edit Profile' : 'Create Your Digital Twin'}
                </h1>
                <p className="text-slate-400">
                    {activeUser ? 'Update your health parameters to refine your twin.' : 'Complete the onboarding to generate your personalized health model.'}
                </p>
            </div>

            {/* Progress Stepper */}
            <div className="flex justify-center mb-8">
                <div className="flex items-center">
                    {steps.map((step, index) => (
                        <div key={step.id} className="flex items-center">
                            <div className={`
                                relative w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300
                                ${currentStep === step.id ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-500/30 scale-110' :
                                    currentStep > step.id ? 'bg-blue-500 text-white' : 'bg-slate-700 text-slate-500'}
                            `}>
                                {currentStep > step.id ? <Check className="w-5 h-5" /> : step.id}
                                <span className={`absolute -bottom-6 text-xs font-medium whitespace-nowrap ${currentStep === step.id ? 'text-cyan-400' : 'text-slate-500'}`}>
                                    {step.title}
                                </span>
                            </div>
                            {index < steps.length - 1 && (
                                <div className={`w-12 h-1 mx-2 rounded-full transition-colors duration-300 ${currentStep > step.id ? 'bg-blue-500' : 'bg-slate-700'}`} />
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Form Card */}
            <motion.div
                layout
                className="glass-card p-8 rounded-2xl relative overflow-hidden min-h-[400px]"
            >
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentStep}
                        variants={fadeIn}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        transition={{ duration: 0.3 }}
                    >
                        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                            {React.createElement(steps[currentStep - 1].icon, { className: "w-6 h-6 text-cyan-500" })}
                            {steps[currentStep - 1].title} Details
                        </h2>
                        <CurrentComponent
                            data={formData}
                            update={handleUpdate}
                            toggleArray={toggleArrayItem}
                        />
                    </motion.div>
                </AnimatePresence>

                {/* Navigation Buttons */}
                <div className="mt-8 flex justify-between pt-6 border-t border-white/10">
                    <button
                        onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
                        disabled={currentStep === 1}
                        className="px-6 py-2.5 rounded-xl font-medium text-slate-400 hover:bg-white/5 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        Back
                    </button>

                    {currentStep < steps.length ? (
                        <button
                            onClick={() => setCurrentStep(prev => Math.min(steps.length, prev + 1))}
                            className="flex items-center gap-2 px-6 py-2.5 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl font-medium shadow-lg shadow-cyan-500/20 transition-all hover:translate-y-[-1px]"
                        >
                            Next Step <ChevronRight className="w-4 h-4" />
                        </button>
                    ) : (
                        <button
                            onClick={handleSubmit}
                            disabled={isSubmitting}
                            className="flex items-center gap-2 px-8 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-medium shadow-lg shadow-emerald-500/20 transition-all hover:translate-y-[-1px]"
                        >
                            {isSubmitting ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                    Saving...
                                </>
                            ) : (
                                <>
                                    Complete Profile <Check className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    )}
                </div>
            </motion.div>

        </motion.div>
    );
}
