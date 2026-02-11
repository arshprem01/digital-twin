'use client';

import Link from 'next/link';
import { ArrowRight, Activity, Brain, HeartPulse, Shield, Sparkles, Scan, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LandingPage() {
    return (
        <main className="relative w-full min-h-screen overflow-hidden flex flex-col items-center justify-center bg-deep-space">
            {/* Background Image with Parallax & Spotlight */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5 }}
                className="absolute inset-0 z-0"
            >
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80"
                    style={{
                        backgroundImage: 'url(/hero-neon-xray.jpg)',
                    }}
                />
                {/* Dynamic Overlay Gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-deep-space via-transparent to-deep-space/80"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-deep-space via-transparent to-deep-space/80"></div>

                {/* Vignette & Spotlight */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_10%,#020024_90%)]"></div>

                {/* Animated Scanline Overlay */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('/scanline.png')] bg-repeat animate-scan"></div>
            </motion.div>

            {/* Grid Overlay for Tech Feel */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,243,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,243,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none z-0"></div>

            {/* Content Container */}
            <div className="z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* Left Column: Typography & CTA */}
                <div className="text-left space-y-8 pl-4 lg:pl-0">

                    {/* Floating HUD Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="inline-flex items-center gap-3 px-4 py-2 rounded-none border-l-2 border-neon-blue bg-neon-blue/5 backdrop-blur-sm"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-blue opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-blue"></span>
                        </span>
                        <span className="text-xs font-mono text-neon-blue tracking-[0.2em] uppercase">
                            System Online • v2.4.0
                        </span>
                    </motion.div>

                    {/* Main Headline */}
                    <div className="relative">
                        <motion.h1
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="text-6xl md:text-8xl font-sans font-bold tracking-tighter text-white leading-tight"
                        >
                            HUMAN
                        </motion.h1>
                        <motion.h2
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                            className="text-7xl md:text-9xl font-cursive text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-white to-neon-purple drop-shadow-[0_0_15px_rgba(0,243,255,0.5)] -mt-4 ml-2"
                        >
                            Digital Twin
                        </motion.h2>
                    </div>

                    {/* Subtitle with Tech Data */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="max-w-xl text-slate-300 text-lg md:text-xl font-light leading-relaxed border-l border-white/10 pl-6"
                    >
                        <p>
                            A medically-advanced AI replica of your physiology.
                            Predictive analytics meets real-time telemetry.
                        </p>
                        <p className="mt-2 text-neon-blue font-mono text-sm tracking-wide">
                            &gt; INITIALIZING_NEURAL_LINK...
                        </p>
                    </motion.div>

                    {/* Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="flex flex-col sm:flex-row items-start gap-6 pt-4"
                    >
                        <Link href="/dashboard">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="group relative px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-purple text-deep-space font-bold text-lg rounded-sm clip-path-polygon hover:shadow-[0_0_30px_rgba(188,19,254,0.5)] transition-all"
                                style={{ clipPath: 'polygon(10% 0, 100% 0, 100% 70%, 90% 100%, 0 100%, 0 30%)' }}
                            >
                                <span className="flex items-center gap-2">
                                    <Sparkles className="w-5 h-5" />
                                    INITIALIZE TWIN
                                </span>
                                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </motion.button>
                        </Link>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-transparent border border-white/20 text-white font-medium text-lg rounded-sm hover:bg-white/5 hover:border-white/50 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-all flex items-center gap-2"
                        >
                            <Shield className="w-5 h-5 text-neon-blue" />
                            LEARN MORE
                        </motion.button>
                    </motion.div>
                </div>

                {/* Right Column: Interactive Hologram Placeholder / Visuals */}
                <div className="hidden lg:flex flex-col items-end space-y-6">
                    {/* Floating Cards */}
                    {[
                        { icon: HeartPulse, label: 'Vitals', value: 'OPTIMAL', color: 'text-medical-teal' },
                        { icon: Brain, label: 'Cognitive', value: 'ACTIVE', color: 'text-neon-pink' },
                        { icon: Activity, label: 'Metabolism', value: 'STABLE', color: 'text-neon-blue' },
                    ].map((card, i) => (
                        <motion.div
                            key={card.label}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.8 + (i * 0.1) }}
                            className="w-64 bg-deep-space/60 backdrop-blur-md border border-white/10 p-4 rounded-sm flex items-center justify-between shadow-lg hover:border-neon-blue/50 transition-colors"
                        >
                            <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-full bg-white/5 ${card.color}`}>
                                    <card.icon className="w-5 h-5" />
                                </div>
                                <span className="text-sm text-slate-300 font-sans tracking-wide">{card.label}</span>
                            </div>
                            <span className={`text-sm font-mono font-bold ${card.color} animate-pulse-slow`}>
                                {card.value}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Bottom Tech Decoration */}
            <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-deep-space to-transparent pointer-events-none z-20 flex items-end justify-center pb-6">
                <div className="flex items-center gap-8 text-slate-500 text-xs font-mono tracking-[0.3em] opacity-60">
                    <span>BIO-METRICS</span>
                    <span className="w-16 h-[1px] bg-slate-700"></span>
                    <span>NEURAL-NET</span>
                    <span className="w-16 h-[1px] bg-slate-700"></span>
                    <span>GENOMICS</span>
                </div>
            </div>
        </main>
    );
}
