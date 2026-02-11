'use client';

import { motion } from 'framer-motion';
import { Activity, Beaker, FileText, Pill, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { MedicalRecord } from '@/hooks/useMedicalRecords';

export interface TimelineEvent {
    id: string;
    date: string;
    type: MedicalRecord['category'];
    title: string;
    summary: string;
    status: 'improved' | 'worsened' | 'stable' | 'new';
}

interface MedicalTimelineProps {
    events: TimelineEvent[];
}

export default function MedicalTimeline({ events }: MedicalTimelineProps) {
    const getIcon = (type: string) => {
        switch (type) {
            case 'blood_test': return Beaker;
            case 'prescription': return Pill;
            case 'scan': return Activity;
            default: return FileText;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'improved': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
            case 'worsened': return 'text-red-400 bg-red-500/10 border-red-500/20';
            case 'new': return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
            default: return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
        }
    };

    if (events.length === 0) return null;

    return (
        <div className="relative pl-8 space-y-8 py-4">
            {/* Vertical Line */}
            <div className="absolute left-[11px] top-4 bottom-4 w-0.5 bg-gradient-to-b from-cyan-500/50 via-blue-900/30 to-transparent" />

            {events.map((event, index) => {
                const Icon = getIcon(event.type);
                return (
                    <motion.div
                        key={event.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="relative"
                    >
                        {/* Dot on Line */}
                        <div className={`absolute -left-[29px] w-6 h-6 rounded-full border-4 border-black flex items-center justify-center z-10 ${index === 0 ? 'bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]' : 'bg-slate-800 border-slate-700'
                            }`}>
                            {index === 0 && <div className="w-2 h-2 bg-white rounded-full animate-pulse" />}
                        </div>

                        {/* Content Card */}
                        <div className="glass-card p-4 hover:bg-white/5 transition-colors border border-white/5 hover:border-cyan-500/30 group">
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs font-mono text-slate-500">{event.date}</span>
                                    <span className={`text-[10px] px-2 py-0.5 rounded-full border ${getStatusColor(event.status)}`}>
                                        {event.status.toUpperCase()}
                                    </span>
                                </div>
                                <Icon className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 transition-colors" />
                            </div>

                            <h4 className="text-sm font-semibold text-slate-200 mb-1">{event.title}</h4>
                            <p className="text-xs text-slate-400 leading-relaxed">{event.summary}</p>
                        </div>
                    </motion.div>
                );
            })}

            {/* Future Indicator */}
            <div className="relative flex items-center gap-4 opacity-50">
                <div className="absolute -left-[25px] w-4 h-4 rounded-full bg-slate-800 border-2 border-slate-700" />
                <p className="text-xs text-slate-600 italic">Future health records...</p>
            </div>
        </div>
    );
}
