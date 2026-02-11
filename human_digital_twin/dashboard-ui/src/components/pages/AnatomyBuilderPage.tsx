'use client';

import { useState, useEffect, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import {
    Brain, Heart, Wind, Activity, Bone, Droplets, Eye,
    ChevronRight, ChevronLeft, Check, Sparkles, Zap, Scan, Rotate3d
} from 'lucide-react';

interface BodySystemStatus {
    cardiovascular: 'healthy' | 'concern' | 'critical' | 'unknown';
    respiratory: 'healthy' | 'concern' | 'critical' | 'unknown';
    digestive: 'healthy' | 'concern' | 'critical' | 'unknown';
    nervous: 'healthy' | 'concern' | 'critical' | 'unknown';
    musculoskeletal: 'healthy' | 'concern' | 'critical' | 'unknown';
    endocrine: 'healthy' | 'concern' | 'critical' | 'unknown';
    immune: 'healthy' | 'concern' | 'critical' | 'unknown';
    renal: 'healthy' | 'concern' | 'critical' | 'unknown';
}

interface QuestionnaireAnswers {
    heartHealth: string;
    chestPain: string;
    breathingDifficulty: string;
    digestiveIssues: string;
    jointPain: string;
    headaches: string;
    fatigue: string;
    skinConditions: string;
    visionProblems: string;
    urinaryIssues: string;
    bloodSugar: string;
    immuneHealth: string;
}

const questions = [
    {
        id: 'heartHealth',
        system: 'cardiovascular',
        icon: Heart,
        color: '#ef4444',
        question: 'How would you describe your heart health?',
        options: [
            { value: 'excellent', label: 'Excellent - No issues', score: 0 },
            { value: 'good', label: 'Good - Occasional palpitations', score: 1 },
            { value: 'fair', label: 'Fair - Some concerns (high BP, etc.)', score: 2 },
            { value: 'poor', label: 'Poor - Diagnosed heart condition', score: 3 }
        ]
    },
    {
        id: 'chestPain',
        system: 'cardiovascular',
        icon: Heart,
        color: '#ef4444',
        question: 'Do you experience chest pain or discomfort?',
        options: [
            { value: 'never', label: 'Never', score: 0 },
            { value: 'rarely', label: 'Rarely (once a month or less)', score: 1 },
            { value: 'sometimes', label: 'Sometimes (weekly)', score: 2 },
            { value: 'often', label: 'Often (daily)', score: 3 }
        ]
    },
    {
        id: 'breathingDifficulty',
        system: 'respiratory',
        icon: Wind,
        color: '#3b82f6',
        question: 'How is your breathing?',
        options: [
            { value: 'normal', label: 'Normal - No issues', score: 0 },
            { value: 'mild', label: 'Mild shortness with exertion', score: 1 },
            { value: 'moderate', label: 'Moderate breathing difficulty', score: 2 },
            { value: 'severe', label: 'Severe - Asthma/COPD diagnosed', score: 3 }
        ]
    },
    {
        id: 'digestiveIssues',
        system: 'digestive',
        icon: Activity,
        color: '#22c55e',
        question: 'Do you have any digestive issues?',
        options: [
            { value: 'none', label: 'None - Digestion is good', score: 0 },
            { value: 'mild', label: 'Mild - Occasional bloating/discomfort', score: 1 },
            { value: 'moderate', label: 'Moderate - Regular issues (IBS, reflux)', score: 2 },
            { value: 'severe', label: 'Severe - Chronic condition', score: 3 }
        ]
    },
    {
        id: 'jointPain',
        system: 'musculoskeletal',
        icon: Bone,
        color: '#f59e0b',
        question: 'Do you experience joint or muscle pain?',
        options: [
            { value: 'none', label: 'None', score: 0 },
            { value: 'mild', label: 'Mild - Occasional stiffness', score: 1 },
            { value: 'moderate', label: 'Moderate - Regular pain', score: 2 },
            { value: 'severe', label: 'Severe - Arthritis/chronic pain', score: 3 }
        ]
    },
    {
        id: 'headaches',
        system: 'nervous',
        icon: Brain,
        color: '#a855f7',
        question: 'How often do you get headaches?',
        options: [
            { value: 'rarely', label: 'Rarely (once a month or less)', score: 0 },
            { value: 'sometimes', label: 'Sometimes (weekly)', score: 1 },
            { value: 'often', label: 'Often (several times a week)', score: 2 },
            { value: 'daily', label: 'Daily migraines', score: 3 }
        ]
    },
    {
        id: 'fatigue',
        system: 'endocrine',
        icon: Zap,
        color: '#ec4899',
        question: 'How is your energy level?',
        options: [
            { value: 'high', label: 'High - Energetic most days', score: 0 },
            { value: 'normal', label: 'Normal - Occasional tiredness', score: 1 },
            { value: 'low', label: 'Low - Often fatigued', score: 2 },
            { value: 'exhausted', label: 'Exhausted - Chronic fatigue', score: 3 }
        ]
    },
    {
        id: 'bloodSugar',
        system: 'endocrine',
        icon: Droplets,
        color: '#06b6d4',
        question: 'What is your blood sugar status?',
        options: [
            { value: 'normal', label: 'Normal range', score: 0 },
            { value: 'prediabetes', label: 'Prediabetes/borderline', score: 2 },
            { value: 'diabetes', label: 'Diabetes (managed)', score: 2 },
            { value: 'uncontrolled', label: 'Diabetes (uncontrolled)', score: 3 }
        ]
    },
    {
        id: 'urinaryIssues',
        system: 'renal',
        icon: Droplets,
        color: '#14b8a6',
        question: 'Any kidney or urinary health concerns?',
        options: [
            { value: 'none', label: 'None', score: 0 },
            { value: 'mild', label: 'Mild - Occasional issues', score: 1 },
            { value: 'moderate', label: 'Moderate - UTIs/kidney stones', score: 2 },
            { value: 'severe', label: 'Severe - Chronic kidney disease', score: 3 }
        ]
    },
    {
        id: 'immuneHealth',
        system: 'immune',
        icon: Activity,
        color: '#8b5cf6',
        question: 'How often do you get sick?',
        options: [
            { value: 'rarely', label: 'Rarely - Strong immune system', score: 0 },
            { value: 'sometimes', label: 'Sometimes - 2-3 colds per year', score: 1 },
            { value: 'often', label: 'Often - Easily catch infections', score: 2 },
            { value: 'autoimmune', label: 'Autoimmune condition', score: 3 }
        ]
    }
];

// 3D Anatomy Model Component
function AnatomyModel({ systemStatus }: { systemStatus: BodySystemStatus }) {
    const getColor = (status: string) => {
        switch (status) {
            case 'healthy': return '#10b981'; // Emerald
            case 'concern': return '#f59e0b'; // Amber
            case 'critical': return '#ef4444'; // Red
            default: return '#475569'; // Slate-600
        }
    };

    return (
        <group>
            {/* Body silhouette with neon outline effect */}
            <mesh position={[0, 0, 0]}>
                <capsuleGeometry args={[0.6, 2, 8, 16]} />
                <meshStandardMaterial color="#0f172a" transparent opacity={0.8} wireframe />
            </mesh>
            <mesh position={[0, 0, 0]}>
                <capsuleGeometry args={[0.58, 1.98, 8, 16]} />
                <meshStandardMaterial color="#020617" transparent opacity={0.9} />
            </mesh>

            {/* Head */}
            <mesh position={[0, 1.8, 0]}>
                <sphereGeometry args={[0.4, 16, 16]} />
                <meshStandardMaterial color="#1e293b" wireframe />
            </mesh>

            {/* Brain (Nervous System) */}
            <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
                <mesh position={[0, 1.9, 0]}>
                    <sphereGeometry args={[0.25, 16, 16]} />
                    <meshStandardMaterial
                        color={getColor(systemStatus.nervous)}
                        emissive={getColor(systemStatus.nervous)}
                        emissiveIntensity={0.8}
                        roughness={0.2}
                        metalness={0.8}
                    />
                </mesh>
            </Float>

            {/* Heart (Cardiovascular) */}
            <Float speed={3} rotationIntensity={0.3} floatIntensity={0.5}>
                <mesh position={[-0.15, 0.6, 0.3]}>
                    <sphereGeometry args={[0.18, 16, 16]} />
                    <meshStandardMaterial
                        color={getColor(systemStatus.cardiovascular)}
                        emissive={getColor(systemStatus.cardiovascular)}
                        emissiveIntensity={1}
                        roughness={0.2}
                        metalness={0.8}
                    />
                </mesh>
            </Float>

            {/* Lungs (Respiratory) */}
            <mesh position={[0.25, 0.5, 0.2]}>
                <sphereGeometry args={[0.2, 16, 16]} />
                <meshStandardMaterial
                    color={getColor(systemStatus.respiratory)}
                    emissive={getColor(systemStatus.respiratory)}
                    emissiveIntensity={0.6}
                    transparent opacity={0.8}
                />
            </mesh>
            <mesh position={[-0.25, 0.5, 0.2]}>
                <sphereGeometry args={[0.2, 16, 16]} />
                <meshStandardMaterial
                    color={getColor(systemStatus.respiratory)}
                    emissive={getColor(systemStatus.respiratory)}
                    emissiveIntensity={0.6}
                    transparent opacity={0.8}
                />
            </mesh>

            {/* Stomach/Digestive */}
            <mesh position={[0.1, -0.1, 0.2]}>
                <sphereGeometry args={[0.22, 16, 16]} />
                <meshStandardMaterial
                    color={getColor(systemStatus.digestive)}
                    emissive={getColor(systemStatus.digestive)}
                    emissiveIntensity={0.6}
                />
            </mesh>

            {/* Kidneys (Renal) */}
            <mesh position={[0.3, -0.3, 0.1]}>
                <sphereGeometry args={[0.1, 16, 16]} />
                <meshStandardMaterial
                    color={getColor(systemStatus.renal)}
                    emissive={getColor(systemStatus.renal)}
                    emissiveIntensity={0.6}
                />
            </mesh>
            <mesh position={[-0.3, -0.3, 0.1]}>
                <sphereGeometry args={[0.1, 16, 16]} />
                <meshStandardMaterial
                    color={getColor(systemStatus.renal)}
                    emissive={getColor(systemStatus.renal)}
                    emissiveIntensity={0.6}
                />
            </mesh>

            {/* Joints (Musculoskeletal) - represented as shoulder joints */}
            <mesh position={[0.5, 0.8, 0]}>
                <sphereGeometry args={[0.08, 16, 16]} />
                <meshStandardMaterial
                    color={getColor(systemStatus.musculoskeletal)}
                    emissive={getColor(systemStatus.musculoskeletal)}
                    emissiveIntensity={0.8}
                />
            </mesh>
            <mesh position={[-0.5, 0.8, 0]}>
                <sphereGeometry args={[0.08, 16, 16]} />
                <meshStandardMaterial
                    color={getColor(systemStatus.musculoskeletal)}
                    emissive={getColor(systemStatus.musculoskeletal)}
                    emissiveIntensity={0.8}
                />
            </mesh>

            {/* Thyroid (Endocrine) */}
            <mesh position={[0, 1.3, 0.2]}>
                <sphereGeometry args={[0.08, 16, 16]} />
                <meshStandardMaterial
                    color={getColor(systemStatus.endocrine)}
                    emissive={getColor(systemStatus.endocrine)}
                    emissiveIntensity={0.8}
                />
            </mesh>

            {/* Lighting */}
            <ambientLight intensity={0.2} />
            <pointLight position={[5, 5, 5]} intensity={1.5} color="#8b5cf6" />
            <pointLight position={[-5, 5, 5]} intensity={1} color="#06b6d4" />
            <pointLight position={[0, -5, 2]} intensity={0.5} color="#10b981" />
        </group>
    );
}

export default function AnatomyBuilderPage() {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState<Partial<QuestionnaireAnswers>>({});
    const [systemStatus, setSystemStatus] = useState<BodySystemStatus>({
        cardiovascular: 'unknown',
        respiratory: 'unknown',
        digestive: 'unknown',
        nervous: 'unknown',
        musculoskeletal: 'unknown',
        endocrine: 'unknown',
        immune: 'unknown',
        renal: 'unknown'
    });
    const [isComplete, setIsComplete] = useState(false);

    // Update system status based on answers
    useEffect(() => {
        const systemScores: Record<string, number[]> = {
            cardiovascular: [],
            respiratory: [],
            digestive: [],
            nervous: [],
            musculoskeletal: [],
            endocrine: [],
            immune: [],
            renal: []
        };

        questions.forEach(q => {
            const answer = answers[q.id as keyof QuestionnaireAnswers];
            if (answer) {
                const option = q.options.find(o => o.value === answer);
                if (option) {
                    systemScores[q.system].push(option.score);
                }
            }
        });

        const newStatus: BodySystemStatus = { ...systemStatus };

        Object.entries(systemScores).forEach(([system, scores]) => {
            if (scores.length > 0) {
                const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;
                if (avgScore < 1) {
                    newStatus[system as keyof BodySystemStatus] = 'healthy';
                } else if (avgScore < 2) {
                    newStatus[system as keyof BodySystemStatus] = 'concern';
                } else {
                    newStatus[system as keyof BodySystemStatus] = 'critical';
                }
            }
        });

        setSystemStatus(newStatus);
    }, [answers]);

    const handleAnswer = (questionId: string, value: string) => {
        setAnswers(prev => ({ ...prev, [questionId]: value }));
    };

    const nextQuestion = () => {
        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(prev => prev + 1);
        } else {
            setIsComplete(true);
        }
    };

    const prevQuestion = () => {
        if (currentQuestion > 0) {
            setCurrentQuestion(prev => prev - 1);
        }
    };

    const currentQ = questions[currentQuestion];
    const currentAnswer = answers[currentQ?.id as keyof QuestionnaireAnswers];

    const getStatusLabel = (status: string) => {
        switch (status) {
            case 'healthy': return { label: 'Healthy', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' };
            case 'concern': return { label: 'Needs Attention', color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/30' };
            case 'critical': return { label: 'Critical', color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/30' };
            default: return { label: 'Scanning...', color: 'text-slate-400', bg: 'bg-slate-800/50', border: 'border-slate-700/50' };
        }
    };

    if (isComplete) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-12 gap-6 h-[calc(100vh-140px)]"
            >
                {/* 3D Model Result */}
                <div className="col-span-12 lg:col-span-6 glass-premium rounded-2xl p-6 relative overflow-hidden flex flex-col items-center justify-center">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent pointer-events-none"></div>
                    <div className="absolute top-6 left-6 z-10">
                        <h2 className="text-2xl font-bold text-white font-heading flex items-center gap-3">
                            <Sparkles className="w-6 h-6 text-cyan-400" />
                            Digital Twin Calibrated
                        </h2>
                        <p className="text-slate-400 text-sm mt-1">Full body system analysis complete</p>
                    </div>

                    <div className="w-full h-full min-h-[400px]">
                        <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
                            <Suspense fallback={null}>
                                <AnatomyModel systemStatus={systemStatus} />
                                <OrbitControls enableZoom={true} enablePan={false} autoRotate autoRotateSpeed={2} />
                            </Suspense>
                        </Canvas>
                    </div>

                    <div className="absolute bottom-6 right-6 flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/50 border border-white/10 text-xs text-slate-400">
                        <Rotate3d className="w-3.5 h-3.5" />
                        <span>Interactive 3D View</span>
                    </div>
                </div>

                {/* System Status Cards */}
                <div className="col-span-12 lg:col-span-6 space-y-6 flex flex-col max-h-full">
                    <div className="glass-premium rounded-2xl p-6 flex-1 overflow-auto custom-scrollbar">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-white font-heading">System Analysis</h2>
                            <div className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold uppercase tracking-wider">
                                Scan Complete
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {Object.entries(systemStatus).map(([system, status], index) => {
                                const statusInfo = getStatusLabel(status);
                                const systemName = system.charAt(0).toUpperCase() + system.slice(1);
                                return (
                                    <motion.div
                                        key={system}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: index * 0.05 }}
                                        className={`${statusInfo.bg} rounded-xl p-4 border ${statusInfo.border} relative overflow-hidden group`}
                                    >
                                        <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full pointer-events-none group-hover:from-white/10 transition-colors"></div>
                                        <h3 className="text-slate-200 font-bold text-sm mb-1 uppercase tracking-wide opacity-80">{systemName}</h3>
                                        <span className={`text-base font-bold ${statusInfo.color} flex items-center gap-2`}>
                                            {statusInfo.label}
                                        </span>
                                    </motion.div>
                                );
                            })}
                        </div>

                        <div className="mt-6 p-5 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-xl border border-indigo-500/20 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-purple-500"></div>
                            <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                                <Zap className="w-4 h-4 text-amber-400" />
                                AI Recommendations
                            </h3>
                            <ul className="text-sm text-slate-300 space-y-3">
                                {systemStatus.cardiovascular === 'concern' || systemStatus.cardiovascular === 'critical' ? (
                                    <li className="flex items-start gap-2"><span className="text-amber-400 mt-0.5">⚠️</span> Consider cardiac health checkup and BP monitoring.</li>
                                ) : null}
                                {systemStatus.respiratory === 'concern' || systemStatus.respiratory === 'critical' ? (
                                    <li className="flex items-start gap-2"><span className="text-amber-400 mt-0.5">⚠️</span> Pulmonary function test recommended. Avoid pollutants.</li>
                                ) : null}
                                {systemStatus.endocrine === 'concern' || systemStatus.endocrine === 'critical' ? (
                                    <li className="flex items-start gap-2"><span className="text-amber-400 mt-0.5">⚠️</span> Check thyroid profile and fasting blood sugar levels.</li>
                                ) : null}
                                {systemStatus.digestive === 'concern' || systemStatus.digestive === 'critical' ? (
                                    <li className="flex items-start gap-2"><span className="text-amber-400 mt-0.5">⚠️</span> Consider dietary changes (low FODMAP) or gastro consultation.</li>
                                ) : null}
                                {Object.values(systemStatus).every(s => s === 'healthy') && (
                                    <li className="flex items-start gap-2"><span className="text-emerald-400 mt-0.5">✅</span> All systems appear healthy! Maintain current lifestyle.</li>
                                )}
                                <li className="flex items-start gap-2"><span className="text-cyan-400 mt-0.5">💡</span> Proceed to the <strong>Predictions</strong> page to see long-term projections.</li>
                            </ul>
                        </div>
                    </div>

                    <button
                        onClick={() => {
                            setIsComplete(false);
                            setCurrentQuestion(0);
                            setAnswers({});
                        }}
                        className="w-full py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-all border border-slate-700 hover:border-slate-500 shadow-lg hover:shadow-xl"
                    >
                        Retake Assessment
                    </button>
                </div>
            </motion.div>
        );
    }

    return (
        <div className="grid grid-cols-12 gap-6 h-[calc(100vh-140px)]">
            {/* Live 3D Preview */}
            <div className="col-span-12 lg:col-span-5 glass-premium rounded-2xl p-4 relative overflow-hidden flex flex-col">
                {/* Decorative scanning lines */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.8)] animate-scan-y"></div>
                </div>

                <div className="absolute top-6 left-6 z-10">
                    <h2 className="text-xl font-bold text-white font-heading flex items-center gap-2">
                        <Scan className="w-5 h-5 text-cyan-400 animate-pulse" />
                        Live Anatomy Preview
                    </h2>
                    <p className="text-slate-400 text-sm mt-1">Real-time digital twin calibration</p>
                </div>

                {/* System Status Legend */}
                <div className="absolute bottom-6 left-6 z-10 p-3 rounded-xl bg-slate-900/80 backdrop-blur-md border border-white/10 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-medium">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
                        <span className="text-slate-300">Healthy</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-medium">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]"></span>
                        <span className="text-slate-300">Needs Attention</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-medium">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]"></span>
                        <span className="text-slate-300">Critical</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-medium">
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-600"></span>
                        <span className="text-slate-400">Scanning...</span>
                    </div>
                </div>

                <div className="w-full flex-1">
                    <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
                        <Suspense fallback={null}>
                            <AnatomyModel systemStatus={systemStatus} />
                            <OrbitControls enableZoom={true} enablePan={false} />
                        </Suspense>
                    </Canvas>
                </div>
            </div>

            {/* Questionnaire */}
            <div className="col-span-12 lg:col-span-7 flex flex-col h-full">
                {/* Progress */}
                <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">Calibration Progress</span>
                        <span className="text-sm font-bold text-cyan-400">{Math.round((currentQuestion / questions.length) * 100)}%</span>
                    </div>
                    <div className="w-full bg-slate-900/50 rounded-full h-2.5 border border-white/5 overflow-hidden">
                        <motion.div
                            className="bg-gradient-to-r from-cyan-500 to-purple-600 h-full rounded-full relative"
                            initial={{ width: 0 }}
                            animate={{ width: `${questions.length > 0 ? ((currentQuestion + 1) / questions.length) * 100 : 0}%` }}
                        >
                            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                        </motion.div>
                    </div>
                </div>

                {/* Question Card */}
                <div className="flex-1 glass-interactive rounded-2xl p-8 border border-white/5 relative overflow-hidden flex flex-col">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentQuestion}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.3 }}
                            className="h-full flex flex-col"
                        >
                            {/* Question Header */}
                            <div className="flex items-start gap-5 mb-8">
                                <div
                                    className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-lg"
                                    style={{
                                        backgroundColor: `${currentQ.color}20`,
                                        border: `1px solid ${currentQ.color}40`,
                                        boxShadow: `0 0 20px ${currentQ.color}20`
                                    }}
                                >
                                    <currentQ.icon className="w-7 h-7" style={{ color: currentQ.color }} />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-white font-heading leading-tight mb-2">{currentQ.question}</h2>
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/80 border border-white/10 text-xs font-semibold text-slate-300 uppercase tracking-wider">
                                        <Activity className="w-3 h-3" />
                                        {currentQ.system} Analysis
                                    </span>
                                </div>
                            </div>

                            {/* Options */}
                            <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
                                {currentQ.options.map((option) => (
                                    <button
                                        key={option.value}
                                        onClick={() => handleAnswer(currentQ.id, option.value)}
                                        className={`w-full text-left p-5 rounded-xl border transition-all duration-300 relative group overflow-hidden ${currentAnswer === option.value
                                            ? 'bg-cyan-500/20 border-cyan-500/50 text-white shadow-[0_0_20px_rgba(6,182,212,0.2)]'
                                            : 'bg-slate-900/40 border-white/5 text-slate-400 hover:border-white/20 hover:bg-slate-800/60'
                                            }`}
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                        <div className="flex items-center justify-between relative z-10">
                                            <span className="font-medium text-lg">{option.label}</span>
                                            {currentAnswer === option.value && (
                                                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                                                    <div className="w-6 h-6 rounded-full bg-cyan-500 flex items-center justify-center shadow-lg shadow-cyan-500/50">
                                                        <Check className="w-4 h-4 text-white" />
                                                    </div>
                                                </motion.div>
                                            )}
                                        </div>
                                    </button>
                                ))}
                            </div>

                            {/* Navigation */}
                            <div className="flex justify-between mt-8 pt-6 border-t border-white/5">
                                <button
                                    onClick={prevQuestion}
                                    disabled={currentQuestion === 0}
                                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${currentQuestion === 0
                                        ? 'bg-slate-900/50 text-slate-700 cursor-not-allowed'
                                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                                        }`}
                                >
                                    <ChevronLeft className="w-5 h-5" /> Back
                                </button>
                                <button
                                    onClick={nextQuestion}
                                    disabled={!currentAnswer}
                                    className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold transition-all shadow-lg ${!currentAnswer
                                        ? 'bg-slate-800 text-slate-600 cursor-not-allowed'
                                        : 'bg-gradient-to-r from-cyan-600 to-violet-600 text-white hover:from-cyan-500 hover:to-violet-500 shadow-cyan-500/20'
                                        }`}
                                >
                                    {currentQuestion === questions.length - 1 ? 'Complete Results' : 'Next Step'}
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
