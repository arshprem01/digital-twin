'use client';

import { useState, Suspense, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { Brain, Maximize2, RotateCcw, RefreshCw, AlertCircle, Minimize2 } from 'lucide-react';
import SpotlightCard from '@/components/ui/SpotlightCard';
import HumanBodyModel, { ORGANS } from './HumanBodyModel';
import WhyPanel from './WhyPanel';
import { useVisualState, OrganVisualState } from '@/hooks/useVisualState';

/**
 * Scene component for 3D rendering
 */
function Scene({
    selectedOrgan,
    onOrganClick,
    organStates,
    activeMedicationEffects,
    visualMode = 'live'
}: {
    selectedOrgan: string | null;
    onOrganClick: (organ: string) => void;
    organStates: OrganVisualState[];
    activeMedicationEffects: string[];
    visualMode?: 'live' | 'historical' | 'simulation' | 'report';
}) {
    return (
        <>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1.0} color="#ffffff" />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color="#eef2ff" />
            <HumanBodyModel
                selectedOrgan={selectedOrgan}
                onOrganClick={onOrganClick}
                organStates={organStates}
                activeMedicationEffects={activeMedicationEffects}
                visualMode={visualMode}
            />
            <OrbitControls
                enablePan={false}
                minDistance={2}
                maxDistance={5}
                minPolarAngle={Math.PI / 4}
                maxPolarAngle={Math.PI / 1.5}
            />
            <Environment preset="city" />
        </>
    );
}

interface AnatomyViewerProps {
    patientId?: string;
    isLarge?: boolean;
}

/**
 * AnatomyViewer - 3D anatomy visualization with integrated explanation panel
 */
export default function AnatomyViewer({ patientId = 'demo-patient-1', isLarge = false }: AnatomyViewerProps) {
    const [selectedOrgan, setSelectedOrgan] = useState<string | null>(null);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [activeMedicationEffects, setActiveMedicationEffects] = useState<string[]>([]);

    const {
        visualState,
        loading,
        error,
        refetch,
        lastUpdated,
        mode,
        getModeStyles,
        applySimulation,
        clearSimulation,
        scrubToTimestamp,
        returnToLive
    } = useVisualState(patientId);

    const getSelectedOrganData = useCallback((): OrganVisualState | null => {
        if (!selectedOrgan || !visualState) return null;
        return visualState.organs.find(o => o.organ_id === selectedOrgan) ?? null;
    }, [selectedOrgan, visualState]);

    const handleMedicationEffectToggle = useCallback((medicationId: string, showEffect: boolean) => {
        setActiveMedicationEffects(prev =>
            showEffect
                ? [...prev, medicationId]
                : prev.filter(id => id !== medicationId)
        );
    }, []);

    const selectedOrganData = getSelectedOrganData();

    const canvasHeight = isLarge ? 'h-[550px]' : 'h-64';
    const containerClass = isLarge
        ? "p-6 relative overflow-hidden"
        : "p-6 h-full relative overflow-hidden";

    // Outer container needs h-full if not large to maintain layout
    const outerClass = isLarge ? "" : "h-full";

    // Loading state
    if (loading && !visualState) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`${outerClass} flex items-center justify-center`}
            >
                <SpotlightCard className={`${containerClass} w-full flex items-center justify-center`} spotlightColor="rgba(59, 130, 246, 0.15)">
                    <div className="flex items-center gap-3 text-slate-400">
                        <RefreshCw className="w-5 h-5 animate-spin text-blue-500" />
                        Loading anatomy data...
                    </div>
                </SpotlightCard>
            </motion.div>
        );
    }

    // Error state
    if (error && !visualState) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`${outerClass} flex items-center justify-center`}
            >
                <SpotlightCard className={`${containerClass} w-full flex items-center justify-center border-slate-700/50 bg-slate-900/30`} spotlightColor="rgba(239, 68, 68, 0.15)">
                    <div className="text-center">
                        <AlertCircle className="w-8 h-8 text-slate-500 mx-auto mb-2" />
                        <p className="text-slate-400 font-medium">Failed to load organ data</p>
                        <p className="text-slate-500 text-sm mt-1">{error}</p>
                        <button
                            onClick={refetch}
                            className="mt-3 px-4 py-1.5 bg-white/5 text-blue-400 rounded-lg text-sm hover:bg-blue-900/20 border border-blue-900/30 transition-colors shadow-sm"
                        >
                            Retry
                        </button>
                    </div>
                </SpotlightCard>
            </motion.div>
        );
    }

    // Fullscreen mode
    if (isFullscreen) {
        return (
            <div className="fixed inset-0 z-50 bg-black flex flex-col text-white">
                <div className="flex items-center justify-between p-4 border-b border-white/10 bg-black/80 backdrop-blur-md">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20">
                            <Brain className="w-6 h-6 text-blue-400" />
                        </div>
                        <h2 className="text-xl font-bold text-white">3D Anatomy Viewer</h2>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getModeStyles().indicatorColor === '#22c55e' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                            getModeStyles().indicatorColor === '#a855f7' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                                getModeStyles().indicatorColor === '#f59e0b' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                                    'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                            }`}>
                            {getModeStyles().label}
                        </span>
                    </div>
                    <button
                        onClick={() => setIsFullscreen(false)}
                        className="p-2 rounded-xl hover:bg-white/10 text-slate-400 transition-colors"
                    >
                        <Minimize2 className="w-5 h-5" />
                    </button>
                </div>
                <div className="flex-1 grid grid-cols-12 gap-4 p-4">
                    <div className="col-span-8 glass-card overflow-hidden relative border border-white/10">
                        {/* Grid Background */}
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

                        <Canvas camera={{ position: [0, 0.5, 3], fov: 50 }}>
                            <Suspense fallback={null}>
                                <Scene
                                    selectedOrgan={selectedOrgan}
                                    onOrganClick={setSelectedOrgan}
                                    organStates={visualState?.organs || []}
                                    activeMedicationEffects={activeMedicationEffects}
                                    visualMode={mode}
                                />
                            </Suspense>
                        </Canvas>
                    </div>
                    <div className="col-span-4 h-full overflow-auto glass-card p-4 border border-white/10">
                        <WhyPanel
                            selectedOrgan={selectedOrganData}
                            organDisplayName={ORGANS.find(o => o.name === selectedOrgan)?.displayName}
                            className="h-full"
                            isDark={true}
                        />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={outerClass}
        >
            <SpotlightCard className={containerClass} spotlightColor="rgba(59, 130, 246, 0.15)">
                {/* Background Glow */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-900/20 rounded-full blur-3xl -z-10 pointer-events-none" />

                {/* Header */}
                <div className="flex items-center justify-between mb-4 relative z-10">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-900 flex items-center justify-center shadow-lg shadow-blue-500/20">
                            <Brain className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h3 className="text-lg font-semibold text-white">3D Anatomy</h3>
                                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${getModeStyles().indicatorColor === '#22c55e' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                    getModeStyles().indicatorColor === '#a855f7' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                                        getModeStyles().indicatorColor === '#f59e0b' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                                            'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                                    }`}>
                                    {getModeStyles().label}
                                </span>
                            </div>
                            <p className="text-xs text-slate-400">
                                Live Twin Simulation
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={refetch}
                            className="p-2 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
                            title="Refresh data"
                        >
                            <RefreshCw className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setSelectedOrgan(null)}
                            className="p-2 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
                            title="Reset View"
                        >
                            <RotateCcw className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setIsFullscreen(true)}
                            className="p-2 rounded-xl hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
                            title="Fullscreen"
                        >
                            <Maximize2 className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Main Content - 3D Canvas + Explanation Panel */}
                <div className={`grid ${isLarge ? 'grid-cols-12' : 'grid-cols-12'} gap-4 relative z-10`}>
                    {/* 3D Canvas */}
                    <div className={`${isLarge ? 'col-span-8' : 'col-span-8'} bg-black/40 ${canvasHeight} rounded-xl overflow-hidden border border-white/10 relative`}>
                        {/* Grid Background */}
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

                        <Canvas camera={{ position: [0, 0.5, 3], fov: 50 }}>
                            <Suspense fallback={null}>
                                <Scene
                                    selectedOrgan={selectedOrgan}
                                    onOrganClick={setSelectedOrgan}
                                    organStates={visualState?.organs || []}
                                    activeMedicationEffects={activeMedicationEffects}
                                    visualMode={mode}
                                />
                            </Suspense>
                        </Canvas>

                        {/* Overlay Controls */}
                        <div className="absolute bottom-4 left-4 pointer-events-none">
                            <div className="px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-sm text-[10px] text-slate-400 border border-white/10 shadow-sm">
                                Controls: Left Click to Select • Right Click to Rotate
                            </div>
                        </div>
                    </div>

                    {/* Why Panel */}
                    <div className={`${isLarge ? 'col-span-4' : 'col-span-4'} ${canvasHeight} overflow-auto`}>
                        <WhyPanel
                            selectedOrgan={selectedOrganData}
                            organDisplayName={ORGANS.find(o => o.name === selectedOrgan)?.displayName}
                            className="h-full"
                            isDark={true}
                        />
                    </div>
                </div>

                {/* Organ Quick Select */}
                <div className="mt-4 flex gap-2 flex-wrap relative z-10">
                    {visualState?.organs.map((organ) => (
                        <button
                            key={organ.organ_id}
                            onClick={() => setSelectedOrgan(organ.organ_id)}
                            className={`px-3 py-1.5 rounded-full text-xs transition-all flex items-center gap-1.5 border ${selectedOrgan === organ.organ_id
                                ? 'bg-blue-500/10 text-blue-400 border-blue-500/30 shadow-sm'
                                : 'bg-white/5 text-slate-400 hover:bg-white/10 border-white/10'
                                }`}
                        >
                            {/* Status indicator dot */}
                            <span className={`w-1.5 h-1.5 rounded-full ${organ.color_hint === 'green' ? 'bg-emerald-500' :
                                organ.color_hint === 'yellow' ? 'bg-amber-500' :
                                    organ.color_hint === 'orange' ? 'bg-orange-500' :
                                        'bg-rose-500'
                                }`} />
                            {organ.display_name}
                        </button>
                    ))}
                </div>
            </SpotlightCard>
        </motion.div>
    );
}
