'use client';

import { motion } from 'framer-motion';
import {
    Settings, Shield, Trash2, Moon, Globe, Bell, Download,
    RefreshCcw, LogOut, ChevronRight, Activity, Plus, X,
    FileText, Upload, Image, Calendar, Eye, Sparkles, Zap,
    Heart, Database, User, Smartphone, Lock
} from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useMedicalRecords, MedicalRecord } from '@/hooks/useMedicalRecords';
import { useUserContext } from '@/hooks/useUserContext';

import { useMedicalSummary } from '@/hooks/useMedicalSummary';

import MedicalTimeline from '@/components/MedicalTimeline';
import AISummaryCard from '@/components/AISummaryCard';

// Animation variants
const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
    }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
};

export default function SettingsPage() {
    const { activeUser, updateUser } = useUserContext();
    // Map activeUser to userProfile for compatibility or just use activeUser directly
    const userProfile = activeUser;
    const updateProfile = (field: string, value: any) => {
        if (activeUser) {
            updateUser(activeUser.id, { [field]: value });
        }
    };
    const [darkMode, setDarkMode] = useState(false);
    const [notifications, setNotifications] = useState(true);
    const [emailAlerts, setEmailAlerts] = useState(true);

    // Medical Records State
    const { records, addRecord, deleteRecord } = useMedicalRecords();
    const { summaryData, timelineEvents, isGenerating: isGeneratingSummary, generateSummary, clearSummary } = useMedicalSummary();
    const [selectedCategory, setSelectedCategory] = useState<MedicalRecord['category']>('blood_test');
    const [recordDate, setRecordDate] = useState(new Date().toISOString().split('T')[0]);
    const [recordNotes, setRecordNotes] = useState('');
    const [isUploading, setIsUploading] = useState(false);
    const [previewRecord, setPreviewRecord] = useState<MedicalRecord | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Load settings from localStorage
    useEffect(() => {
        const savedSettings = localStorage.getItem('appSettings');
        if (savedSettings) {
            const parsed = JSON.parse(savedSettings);
            setDarkMode(parsed.darkMode || false);
            setNotifications(parsed.notifications ?? true);
            setEmailAlerts(parsed.emailAlerts ?? true);
        }
    }, []);

    const saveSettings = (newSettings: any) => {
        localStorage.setItem('appSettings', JSON.stringify(newSettings));
    };

    const toggleNotifications = () => {
        const newVal = !notifications;
        setNotifications(newVal);
        saveSettings({ darkMode, notifications: newVal, emailAlerts });
    };

    const toggleEmailAlerts = () => {
        const newVal = !emailAlerts;
        setEmailAlerts(newVal);
        saveSettings({ darkMode, notifications, emailAlerts: newVal });
    };

    const handleClearData = () => {
        if (confirm('Are you sure you want to clear ALL health data? This cannot be undone.')) {
            localStorage.removeItem('health_history_v2');
            localStorage.removeItem('userProfile');
            localStorage.removeItem('digital_twin_reports');
            localStorage.removeItem('medical_records_v1');
            localStorage.removeItem('medical_summary_v2');
            localStorage.removeItem('medical_timeline_v2');
            window.location.reload();
        }
    };

    const exportData = () => {
        const data = {
            profile: JSON.parse(localStorage.getItem('userProfile') || 'null'),
            history: JSON.parse(localStorage.getItem('health_history_v2') || '[]'),
            reports: JSON.parse(localStorage.getItem('digital_twin_reports') || '[]'),
            medicalRecords: JSON.parse(localStorage.getItem('medical_records_v1') || '[]'),
            settings: JSON.parse(localStorage.getItem('appSettings') || '{}'),
            summary: localStorage.getItem('medical_summary_v2'),
            timeline: localStorage.getItem('medical_timeline_v2'),
            exportedAt: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `digital-twin-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
        if (!validTypes.includes(file.type)) {
            alert('Please upload an image (JPEG, PNG, WebP) or PDF file.');
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert('File size must be under 5MB.');
            return;
        }

        setIsUploading(true);
        // Add record
        await addRecord(file, selectedCategory, recordDate, recordNotes || undefined);

        // Trigger summary generation (needs the new record which addRecord saves to local storage, 
        // but hook state might not update instantly. We can pass manual context)
        const newRecordObj = {
            id: Date.now().toString(), // Approximate, actual ID generated in hook
            name: file.name,
            date: recordDate,
            category: selectedCategory,
            type: file.type,
            notes: recordNotes || undefined,
            dataUrl: '', // Not needed for summary text generation
            mimeType: file.type,
            uploadedAt: new Date().toISOString()
        };

        // Generate summary passing the context
        generateSummary(newRecordObj, [...records, newRecordObj]);

        setIsUploading(false);
        setRecordNotes('');

        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const getCategoryLabel = (category: MedicalRecord['category']) => {
        const labels = {
            blood_test: 'Blood Test',
            scan: 'Scan (CT/MRI/X-Ray)',
            prescription: 'Prescription',
            other: 'Other'
        };
        return labels[category];
    };

    const getCategoryIcon = (category: MedicalRecord['category']) => {
        switch (category) {
            case 'blood_test': return '🩸';
            case 'scan': return '📷';
            case 'prescription': return '💊';
            default: return '📄';
        }
    };

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-6"
        >
            {/* Header */}
            <motion.div
                variants={fadeInUp}
                className="flex items-center justify-between"
            >
                <div>
                    <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                        <Settings className="w-8 h-8 text-slate-400" />
                        Settings & Configuration
                    </h2>
                    <p className="text-slate-400">Manage your preferences, data, and integrations</p>
                </div>
            </motion.div>

            {/* Quick Stats Row */}
            <motion.div
                variants={staggerContainer}
                className="grid grid-cols-2 md:grid-cols-4 gap-4"
            >
                {[
                    { label: 'System Status', value: 'Active', icon: Activity, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
                    { label: 'Storage Used', value: '24 MB', icon: Database, color: 'text-blue-400', bg: 'bg-blue-500/10' },
                    { label: 'Data Sync', value: 'Local Only', icon: Shield, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
                    { label: 'App Version', value: 'v1.2.0', icon: Zap, color: 'text-sky-400', bg: 'bg-sky-500/10' },
                ].map((stat) => (
                    <motion.div
                        key={stat.label}
                        variants={fadeInUp}
                        className="glass-card p-4 flex items-center gap-4"
                    >
                        <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center`}>
                            <stat.icon className={`w-6 h-6 ${stat.color}`} />
                        </div>
                        <div>
                            <p className="text-sm text-slate-400">{stat.label}</p>
                            <p className="text-lg font-bold text-white">{stat.value}</p>
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            <div className="grid grid-cols-12 gap-6">
                {/* Left Column - Preferences & Profile */}
                <div className="col-span-12 lg:col-span-8 space-y-6">

                    {/* General Preferences */}
                    <motion.div variants={fadeInUp} className="glass-card p-6">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-cyan-400" />
                            App Preferences
                        </h3>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-4 glass-subtle rounded-xl border border-white/5">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white/5 rounded-lg">
                                        <Bell className="w-5 h-5 text-slate-400" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-slate-200">Push Notifications</p>
                                        <p className="text-xs text-slate-500">Alerts for health anomalies</p>
                                    </div>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" className="sr-only peer" checked={notifications} onChange={toggleNotifications} />
                                    <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:bg-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-600"></div>
                                </label>
                            </div>

                            <div className="flex items-center justify-between p-4 glass-subtle rounded-xl border border-white/5">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white/5 rounded-lg">
                                        <Globe className="w-5 h-5 text-slate-400" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-slate-200">Email Reports</p>
                                        <p className="text-xs text-slate-500">Weekly health summary</p>
                                    </div>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" className="sr-only peer" checked={emailAlerts} onChange={toggleEmailAlerts} />
                                    <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:bg-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-600"></div>
                                </label>
                            </div>

                            <div className="flex items-center justify-between p-4 glass-subtle rounded-xl opacity-60 cursor-not-allowed border border-white/5">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white/5 rounded-lg">
                                        <Moon className="w-5 h-5 text-slate-400" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-slate-200">Dark Mode</p>
                                        <p className="text-xs text-slate-500">Always on (Standard)</p>
                                    </div>
                                </div>
                                <div className="w-11 h-6 bg-cyan-600 rounded-full relative">
                                    <div className="absolute right-0.5 top-0.5 w-5 h-5 bg-white rounded-full"></div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Medical Records Upload & Analysis */}
                    <motion.div variants={fadeInUp} className="glass-card p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                                <FileText className="w-5 h-5 text-cyan-400" />
                                Medical Records
                            </h3>
                            {summaryData && (
                                <button
                                    onClick={clearSummary}
                                    className="text-xs text-red-400 hover:text-red-300 transition-colors"
                                >
                                    Reset Analysis
                                </button>
                            )}
                        </div>

                        {/* AI Summary Card */}
                        {(summaryData || isGeneratingSummary) && (
                            <div className="mb-6">
                                <AISummaryCard data={summaryData} isLoading={isGeneratingSummary} />
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                            <div>
                                <label className="block text-xs font-medium text-slate-400 mb-1">Category</label>
                                <select
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value as MedicalRecord['category'])}
                                    className="w-full px-3 py-2 rounded-lg bg-black/50 border border-white/10 text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                                >
                                    <option value="blood_test">Blood Test</option>
                                    <option value="scan">Scan/Imaging</option>
                                    <option value="prescription">Prescription</option>
                                    <option value="other">Other Report</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-slate-400 mb-1">Date</label>
                                <input
                                    type="date"
                                    value={recordDate}
                                    onChange={(e) => setRecordDate(e.target.value)}
                                    className="w-full px-3 py-2 rounded-lg bg-black/50 border border-white/10 text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-slate-400 mb-1">Notes</label>
                                <input
                                    type="text"
                                    value={recordNotes}
                                    onChange={(e) => setRecordNotes(e.target.value)}
                                    placeholder="Optional notes..."
                                    className="w-full px-3 py-2 rounded-lg bg-black/50 border border-white/10 text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                                />
                            </div>
                        </div>

                        <div
                            onClick={() => fileInputRef.current?.click()}
                            className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center cursor-pointer hover:bg-white/5 hover:border-cyan-500/50 transition-all mb-8"
                        >
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/jpeg,image/png,image/webp,application/pdf"
                                onChange={handleFileUpload}
                                className="hidden"
                            />
                            {isUploading ? (
                                <div className="flex flex-col items-center gap-2">
                                    <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
                                    <p className="text-sm text-slate-400">Uploading...</p>
                                </div>
                            ) : (
                                <>
                                    <div className="w-12 h-12 bg-cyan-500/10 text-cyan-400 rounded-full flex items-center justify-center mx-auto mb-3">
                                        <Upload className="w-6 h-6" />
                                    </div>
                                    <p className="text-sm font-medium text-slate-300">Click to upload or drag and drop</p>
                                    <p className="text-xs text-slate-500 mt-1">PDF, JPG, PNG (Max 5MB)</p>
                                </>
                            )}
                        </div>

                        {/* Timeline & Recent Uploads */}
                        {(timelineEvents.length > 0 || records.length > 0) && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/5">
                                {/* Timeline Column */}
                                <div>
                                    <h4 className="text-sm font-medium text-slate-300 mb-4 flex items-center gap-2">
                                        <Activity className="w-4 h-4 text-cyan-400" />
                                        Patient Journey
                                    </h4>
                                    <MedicalTimeline events={timelineEvents} />
                                </div>

                                {/* File List Column */}
                                <div>
                                    <h4 className="text-sm font-medium text-slate-300 mb-4 flex items-center gap-2">
                                        <FileText className="w-4 h-4 text-slate-400" />
                                        Files Repository
                                    </h4>
                                    <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                                        {records.map((record) => (
                                            <div key={record.id} className="flex items-center justify-between p-3 bg-white/5 border border-white/5 rounded-lg hover:shadow-sm transition-shadow group">
                                                <div className="flex items-center gap-3">
                                                    <span className="text-xl group-hover:scale-110 transition-transform">{getCategoryIcon(record.category)}</span>
                                                    <div>
                                                        <p className="text-sm font-medium text-slate-200 truncate max-w-[140px]">{record.name}</p>
                                                        <p className="text-[10px] text-slate-500">{record.date}</p>
                                                    </div>
                                                </div>
                                                <div className="flex gap-1">
                                                    <button
                                                        onClick={() => setPreviewRecord(record)}
                                                        className="p-1.5 hover:bg-white/10 text-slate-400 hover:text-cyan-400 rounded-md transition-colors"
                                                    >
                                                        <Eye className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => deleteRecord(record.id)}
                                                        className="p-1.5 hover:bg-white/10 text-slate-400 hover:text-red-400 rounded-md transition-colors"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </div>

                {/* Right Column - Data & Danger Zone */}
                <div className="col-span-12 lg:col-span-4 space-y-6">

                    {/* Data Management */}
                    <motion.div variants={fadeInUp} className="glass-card p-6">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                            <Database className="w-5 h-5 text-indigo-400" />
                            Data Management
                        </h3>

                        <div className="space-y-3">
                            <button
                                onClick={exportData}
                                className="w-full flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl hover:shadow-md transition-all group"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-blue-500/10 rounded-lg group-hover:bg-blue-500/20 transition-colors">
                                        <Download className="w-5 h-5 text-blue-400" />
                                    </div>
                                    <div className="text-left">
                                        <p className="font-medium text-slate-200">Export All Data</p>
                                        <p className="text-xs text-slate-500">Download JSON backup</p>
                                    </div>
                                </div>
                                <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-blue-400" />
                            </button>

                            <button className="w-full flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl hover:shadow-md transition-all group">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-cyan-500/10 rounded-lg group-hover:bg-cyan-500/20 transition-colors">
                                        <RefreshCcw className="w-5 h-5 text-cyan-400" />
                                    </div>
                                    <div className="text-left">
                                        <p className="font-medium text-slate-200">Force Sync</p>
                                        <p className="text-xs text-slate-500">Update local cache</p>
                                    </div>
                                </div>
                                <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-cyan-400" />
                            </button>
                        </div>
                    </motion.div>

                    {/* Danger Zone */}
                    <motion.div variants={fadeInUp} className="glass-card p-6 border-red-500/20 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-red-500/10 rounded-full blur-2xl pointer-events-none" />

                        <h3 className="text-lg font-semibold text-red-500 mb-4 flex items-center gap-2">
                            <Lock className="w-5 h-5" />
                            Danger Zone
                        </h3>

                        <p className="text-sm text-slate-400 mb-4">
                            Irreversible actions. Proceed with caution.
                        </p>

                        <button
                            onClick={handleClearData}
                            className="w-full py-3 px-4 bg-red-500/10 text-red-400 font-medium rounded-xl border border-red-500/20 hover:bg-red-500/20 hover:border-red-500/30 transition-all flex items-center justify-center gap-2"
                        >
                            <Trash2 className="w-4 h-4" />
                            Reset All Data
                        </button>
                    </motion.div>

                    {/* System Info */}
                    <motion.div variants={fadeInUp} className="text-center p-4">
                        <div className="flex items-center justify-center gap-2 text-slate-500 mb-2">
                            <Shield className="w-4 h-4" />
                            <span className="text-xs font-semibold tracking-wider uppercase">Secure Enclave</span>
                        </div>
                        <p className="text-[10px] text-slate-500">
                            Your health data is processed locally within your browser's secure environment. No sensitive data leaves your device without your explicit action.
                        </p>
                    </motion.div>

                </div>
            </div>

            {/* Document Preview Modal */}
            {previewRecord && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setPreviewRecord(null)}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-zinc-900 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-white/10"
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/5">
                            <div>
                                <h3 className="font-bold text-white">{previewRecord.name}</h3>
                                <p className="text-xs text-slate-400">{previewRecord.date} • {getCategoryLabel(previewRecord.category)}</p>
                            </div>
                            <button onClick={() => setPreviewRecord(null)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                                <X className="w-5 h-5 text-slate-400" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-auto bg-black/50 p-4 flex items-center justify-center">
                            {previewRecord.mimeType === 'application/pdf' ? (
                                <iframe src={previewRecord.dataUrl} className="w-full h-full min-h-[60vh] rounded-lg shadow-sm bg-white" />
                            ) : (
                                <img src={previewRecord.dataUrl} alt={previewRecord.name} className="max-w-full max-h-[70vh] rounded-lg shadow-lg object-contain" />
                            )}
                        </div>

                        {previewRecord.notes && (
                            <div className="p-4 border-t border-white/10 bg-white/5">
                                <p className="text-sm text-slate-300"><span className="font-semibold">Notes:</span> {previewRecord.notes}</p>
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </motion.div>
    );
}
