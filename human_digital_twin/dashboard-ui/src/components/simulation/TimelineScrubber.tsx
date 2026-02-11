import React from 'react';
import { useSimulation } from './SimulationProvider';
import { Play, Pause, FastForward, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';

export const TimelineScrubber = () => {
    const {
        is_simulated,
        status,
        current_hour,
        max_hour,
        play,
        pause,
        seek,
        setSpeed,
        speed,
        startSimulation,
        loading
    } = useSimulation();

    if (!is_simulated) {
        return (
            <div className="w-full glass-panel border-b border-white/5 p-4 flex items-center justify-between z-40 relative">
                <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                        <RotateCcw className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                        <h3 className="text-white font-medium">Real-Time Monitoring</h3>
                        <p className="text-xs text-slate-400">Live data stream active</p>
                    </div>
                </div>
                <button
                    onClick={() => startSimulation(['aspirin', 'lisinopril'])} // Demo drugs
                    disabled={loading}
                    className="bg-violet-600 hover:bg-violet-700 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 shadow-lg shadow-violet-500/20"
                >
                    {loading ? 'Initializing...' : 'Run Simulation'}
                </button>
            </div>
        );
    }

    const formatTime = (h: number) => `T+${Math.floor(h)}h`;

    return (
        <div className="w-full bg-black/80 border-b border-white/10 p-4 backdrop-blur-md sticky top-0 z-40 shadow-sm">
            <div className="max-w-7xl mx-auto flex flex-col gap-4">

                {/* Header / Meta */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="px-2 py-1 bg-violet-900/40 text-violet-300 text-xs font-bold rounded uppercase tracking-wider border border-violet-500/20">
                            Simulation Mode
                        </div>
                        <span className="text-slate-400 text-sm">Predicting future health states</span>
                    </div>
                    <div className="text-2xl font-mono text-white font-bold">
                        {formatTime(current_hour)}
                    </div>
                </div>

                {/* Controls & Scrubber */}
                <div className="flex items-center gap-6">

                    {/* Playback Controls */}
                    <div className="flex items-center gap-2">
                        <button
                            onClick={status === 'running' ? pause : play}
                            className="w-10 h-10 rounded-full bg-slate-800 text-white flex items-center justify-center hover:bg-slate-700 transition-colors shadow-md border border-white/10"
                        >
                            {status === 'running' ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-1" />}
                        </button>

                        <div className="flex bg-white/5 rounded-lg p-1 border border-white/10">
                            {[1, 2, 5].map((s) => (
                                <button
                                    key={s}
                                    onClick={() => setSpeed(s)}
                                    className={`px-2 py-1 text-xs rounded font-medium ${speed === s ? 'bg-white/10 text-white shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
                                >
                                    {s}x
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Timeline Slider */}
                    <div className="flex-1 relative h-6 flex items-center group">
                        {/* Track background */}
                        <div className="absolute w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                            {/* Progress Fill */}
                            <motion.div
                                className="h-full bg-gradient-to-r from-violet-600 to-fuchsia-500"
                                style={{ width: `${(current_hour / max_hour) * 100}%` }}
                            />
                        </div>

                        {/* Input Range (Invisible interaction layer) */}
                        <input
                            type="range"
                            min={0}
                            max={max_hour}
                            step={0.1}
                            value={current_hour}
                            onChange={(e) => seek(parseFloat(e.target.value))}
                            className="absolute w-full h-full opacity-0 cursor-pointer z-10"
                        />

                        {/* Thumb (Visual only) */}
                        <motion.div
                            className="absolute h-4 w-4 bg-white rounded-full shadow-md border border-violet-500/50 pointer-events-none"
                            style={{ left: `${(current_hour / max_hour) * 100}%` }}
                            animate={{ scale: status === 'running' ? [1, 1.2, 1] : 1 }}
                            transition={{ repeat: Infinity, duration: 2 }}
                        />
                    </div>

                    {/* Exit Button */}
                    <button
                        onClick={() => window.location.reload()} // Simple exit for demo
                        className="text-slate-500 hover:text-violet-400 text-sm font-medium transition-colors"
                    >
                        Exit
                    </button>
                </div>
            </div>
        </div>
    );
};
