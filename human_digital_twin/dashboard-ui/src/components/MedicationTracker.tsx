'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pill, Clock, CheckCircle, AlertCircle, Plus, Trash2, Sparkles, X, ChevronDown, TrendingUp } from 'lucide-react';
import { Medication } from '@/hooks/useMedications';
import SpotlightCard from '@/components/ui/SpotlightCard';

interface MedicationTrackerProps {
    medications: Medication[];
    loading?: boolean;
    onToggleMedication: (medicationId: string) => void;
    onAddFromDatabase: (name: string) => void;
    onRemoveMedication: (medicationId: string) => void;
    onUpdateDosage?: (medicationId: string, newValue: number, newUnit: string) => void;
    availableMedications: { name: string; type: string; dosage: string; organEffects: any[] }[];
    getAdherence?: (medicationId: string) => number;
}

export default function MedicationTracker({
    medications = [],
    loading = false,
    onToggleMedication,
    onAddFromDatabase,
    onRemoveMedication,
    onUpdateDosage,
    availableMedications = [],
    getAdherence,
}: MedicationTrackerProps) {
    const [showAddMenu, setShowAddMenu] = useState(false);
    const [filter, setFilter] = useState<'all' | 'medication' | 'supplement'>('all');

    const takenCount = medications.filter(m => m.taken).length;
    const medicationCount = medications.filter(m => m.type === 'medication').length;
    const supplementCount = medications.filter(m => m.type === 'supplement').length;

    const filteredMedications = medications.filter(m =>
        filter === 'all' || m.type === filter
    );

    const handleAddMedication = (name: string) => {
        onAddFromDatabase(name);
        setShowAddMenu(false);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="h-full"
        >
            <SpotlightCard className="p-5 h-full relative" spotlightColor="rgba(6, 182, 212, 0.15)">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                            <Pill className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-white font-heading">Medications</h3>
                            <p className="text-sm text-slate-400">
                                {takenCount}/{medications.length} taken today
                            </p>
                        </div>
                    </div>

                    {/* Filter pills */}
                    <div className="flex gap-1">
                        {(['all', 'medication', 'supplement'] as const).map(f => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-2.5 py-1 text-[10px] rounded-full font-medium transition-colors ${filter === f
                                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                                    : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                                    }`}
                            >
                                {f === 'all' ? 'All' : f === 'medication' ? `Meds (${medicationCount})` : `Supps (${supplementCount})`}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${medications.length > 0 ? (takenCount / medications.length) * 100 : 0}%` }}
                            transition={{ duration: 0.5 }}
                        />
                    </div>
                </div>

                {/* Medication List */}
                <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
                    {filteredMedications.length === 0 ? (
                        <div className="text-center py-8 text-slate-500">
                            <Pill className="w-8 h-8 mx-auto mb-2 opacity-50" />
                            <p className="text-sm">No {filter === 'all' ? 'medications' : filter + 's'} added</p>
                            <p className="text-xs text-slate-500">Click below to add one</p>
                        </div>
                    ) : (
                        filteredMedications.map((med, index) => (
                            <motion.div
                                key={med.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className={`p-3 rounded-xl border transition-all group ${med.taken
                                    ? 'bg-cyan-500/10 border-cyan-500/20'
                                    : 'glass-subtle hover:bg-white/5 border-white/5'
                                    }`}
                            >
                                <div className="flex items-center justify-between">
                                    {/* Click area for toggle */}
                                    <div
                                        className="flex items-center gap-3 flex-1 cursor-pointer"
                                        onClick={() => onToggleMedication(med.id)}
                                    >
                                        {med.taken ? (
                                            <CheckCircle className="w-5 h-5 text-cyan-500" />
                                        ) : (
                                            <AlertCircle className="w-5 h-5 text-amber-500" />
                                        )}
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2">
                                                <p className="font-medium text-slate-200 text-sm">{med.name}</p>
                                                {med.type === 'supplement' && (
                                                    <Sparkles className="w-3 h-3 text-purple-400" />
                                                )}
                                            </div>
                                            <p className="text-[11px] text-slate-400">{med.dosage} • {med.frequency}</p>
                                        </div>
                                    </div>

                                    {/* Right side: adherence + remove */}
                                    <div className="flex items-center gap-2">
                                        {getAdherence && (
                                            <div className="text-right hidden sm:block">
                                                <div className="flex items-center gap-1 text-[10px] text-slate-500">
                                                    <TrendingUp className="w-3 h-3" />
                                                    {getAdherence(med.id)}% adherence
                                                </div>
                                            </div>
                                        )}

                                        <div className="text-right">
                                            <div className="flex items-center gap-1 text-[10px] text-slate-500">
                                                <Clock className="w-3 h-3" />
                                                {med.nextDose}
                                            </div>
                                        </div>

                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onRemoveMedication(med.id);
                                            }}
                                            className="p-1.5 opacity-0 group-hover:opacity-100 hover:bg-red-500/20 rounded-lg transition-all"
                                        >
                                            <Trash2 className="w-3.5 h-3.5 text-red-400" />
                                        </button>
                                    </div>
                                </div>

                                {/* Organ effects preview */}
                                <div className="mt-2 flex flex-wrap gap-1">
                                    {med.organEffects.slice(0, 3).map((effect, i) => (
                                        <span
                                            key={i}
                                            className="text-[9px] px-1.5 py-0.5 bg-blue-500/10 text-blue-400 rounded border border-blue-500/20"
                                        >
                                            {effect.organId} +{effect.basePercentageChange}%
                                        </span>
                                    ))}
                                    {med.organEffects.length > 3 && (
                                        <span className="text-[9px] text-slate-500">+{med.organEffects.length - 3} more</span>
                                    )}
                                </div>
                            </motion.div>
                        ))
                    )}
                </div>

                {/* Add Medication/Supplement Button */}
                <div className="mt-4 relative">
                    <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => setShowAddMenu(!showAddMenu)}
                        className="w-full py-3 border-2 border-dashed border-white/10 rounded-xl text-slate-400 hover:border-cyan-500/50 hover:text-cyan-400 transition-colors flex items-center justify-center gap-2 bg-white/5"
                    >
                        <Plus className="w-4 h-4" />
                        Add Medication / Supplement
                        <ChevronDown className={`w-4 h-4 transition-transform ${showAddMenu ? 'rotate-180' : ''}`} />
                    </motion.button>

                    {/* Dropdown Menu */}
                    <AnimatePresence>
                        {showAddMenu && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="absolute bottom-full mb-2 left-0 right-0 glass-elevated overflow-hidden z-50 bg-black/90 border border-white/10"
                            >
                                <div className="p-3 border-b border-white/10 flex justify-between items-center">
                                    <span className="text-xs font-semibold text-slate-400">Select to Add</span>
                                    <button onClick={() => setShowAddMenu(false)}>
                                        <X className="w-4 h-4 text-slate-500 hover:text-slate-300" />
                                    </button>
                                </div>
                                <div className="max-h-48 overflow-y-auto">
                                    {availableMedications.length === 0 ? (
                                        <div className="p-4 text-center text-slate-500 text-sm">
                                            All available medications added
                                        </div>
                                    ) : (
                                        availableMedications.map((med) => (
                                            <button
                                                key={med.name}
                                                onClick={() => handleAddMedication(med.name)}
                                                className="w-full px-4 py-3 hover:bg-white/5 flex items-center gap-3 transition-colors border-b border-white/5 last:border-0"
                                            >
                                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${med.type === 'medication'
                                                    ? 'bg-cyan-500/10'
                                                    : 'bg-purple-500/10'
                                                    }`}>
                                                    {med.type === 'medication' ? (
                                                        <Pill className="w-4 h-4 text-cyan-400" />
                                                    ) : (
                                                        <Sparkles className="w-4 h-4 text-purple-400" />
                                                    )}
                                                </div>
                                                <div className="text-left flex-1">
                                                    <p className="text-sm font-medium text-slate-200">{med.name}</p>
                                                    <p className="text-[10px] text-slate-400">{med.dosage}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-[10px] text-blue-400">
                                                        {med.organEffects.length} organ{med.organEffects.length > 1 ? 's' : ''}
                                                    </p>
                                                </div>
                                            </button>
                                        ))
                                    )}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Loading overlay */}
                {loading && (
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm rounded-3xl flex items-center justify-center z-50">
                        <div className="w-6 h-6 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
                    </div>
                )}
            </SpotlightCard>
        </motion.div>
    );
}
