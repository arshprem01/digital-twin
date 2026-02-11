'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard,
    Activity,
    AlertTriangle,
    User,
    Pill,
    Apple,
    FileText,
    Settings,
    History,
    LineChart,
    Hammer,
    LogOut,
    Menu,
    X,
    ChevronRight,
    Sparkles
} from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';

interface SidebarProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
}

const navItems = [
    { id: 'overview', label: 'Overview', iconPath: '/icons/realistic/overview.png' },
    { id: 'twin', label: 'Twin', iconPath: '/icons/realistic/twin.png' },
    { id: 'vitals', label: 'Vitals', iconPath: '/icons/realistic/vitals.png' },
    { id: 'risks', label: 'Risk Analysis', iconPath: '/icons/realistic/risks.png' },
    { id: 'anatomy', label: '3D Anatomy', iconPath: '/icons/realistic/anatomy.png' },
    { id: 'medications', label: 'Medications', iconPath: '/icons/realistic/pill.png' },
    { id: 'nutrition', label: 'Nutrition', iconPath: '/icons/realistic/apple.png' },
    { id: 'reports', label: 'Reports', iconPath: '/icons/realistic/reports.png' },
    { id: 'predictions', label: 'Predictions', iconPath: '/icons/realistic/predictions.png' },
    { id: 'history', label: 'History', iconPath: '/icons/realistic/history.png' },
    { id: 'anatomy-builder', label: 'Builder', iconPath: '/icons/realistic/builder.png' },
    { id: 'settings', label: 'Settings', iconPath: '/icons/realistic/settings.png' },
];

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
    const [isOpen, setIsOpen] = useState(false);

    const toggleSidebar = () => setIsOpen(!isOpen);

    const sidebarContent = (
        <div className="flex flex-col h-full glass-panel w-72 p-6 border-r border-white/5">
            {/* Logo Section */}
            <div className="flex items-center gap-3 mb-10 px-2 group cursor-pointer">
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center shadow-lg shadow-violet-900/40"
                >
                    <Sparkles className="w-6 h-6 text-white" />
                    <div className="absolute inset-0 rounded-2xl bg-white/20 animate-pulse-soft" />
                </motion.div>
                <div>
                    <h1 className="text-2xl font-bold font-heading text-white tracking-tight">
                        Digi<span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Twin</span>
                    </h1>
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest font-medium">
                        Medical Digital Twin
                    </p>
                </div>
            </div>

            {/* Navigation Items */}
            <nav className="flex-1 overflow-y-auto space-y-1 pr-2 custom-scrollbar">
                {navItems.map((item, index) => {
                    const isActive = activeTab === item.id;

                    return (
                        <motion.button
                            key={item.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            onClick={() => {
                                onTabChange(item.id);
                                setIsOpen(false);
                            }}
                            className={`relative w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-300 group overflow-hidden ${isActive
                                ? 'text-white shadow-lg shadow-violet-900/20'
                                : 'text-slate-400 hover:bg-white/5 hover:text-white'
                                }`}
                        >
                            {/* Active Background & Glow */}
                            {isActive && (
                                <motion.div
                                    layoutId="active-nav-bg"
                                    className="absolute inset-0 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-xl opacity-90"
                                    initial={false}
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}

                            {/* Icon Container */}
                            <div className={`relative z-10 p-1.5 rounded-lg transition-all duration-300 ${isActive
                                ? 'bg-white/20'
                                : 'bg-white/5 group-hover:bg-white/10'
                                }`}>
                                <div className={`relative w-6 h-6 transition-transform duration-300 group-hover:scale-110 ${isActive ? 'scale-110' : 'opacity-70 group-hover:opacity-100'}`}>
                                    <div className={`absolute inset-0 bg-gradient-to-tr from-cyan-400 to-fuchsia-400 blur-md opacity-0 transition-opacity duration-300 ${isActive ? 'opacity-40' : 'group-hover:opacity-20'}`} />
                                    <Image
                                        src={item.iconPath}
                                        alt={item.label}
                                        width={24}
                                        height={24}
                                        className={`relative z-10 object-contain drop-shadow-[0_0_5px_rgba(255,255,255,0.3)] ${isActive ? 'brightness-110 contrast-125 saturate-150' : ''}`}
                                    />
                                </div>
                            </div>

                            {/* Label */}
                            <span className={`relative z-10 font-medium text-sm tracking-wide ${isActive ? 'text-white' : ''
                                }`}>
                                {item.label}
                            </span>

                            {/* Chevron for active */}
                            {isActive && (
                                <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="ml-auto relative z-10"
                                >
                                    <ChevronRight className="w-4 h-4 text-white/70" />
                                </motion.div>
                            )}
                        </motion.button>
                    );
                })}
            </nav>

            {/* User Profile / Logout Section */}
            <div className="mt-auto pt-6 border-t border-white/5">
                <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => { }}
                    className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-slate-400 hover:bg-white/5 hover:text-violet-400 border border-transparent hover:border-violet-900/30 transition-all duration-300 group"
                >
                    <div className="p-1.5 rounded-lg bg-white/5 group-hover:bg-violet-900/20 transition-colors">
                        <Image
                            src="/icons/realistic/signout.png"
                            alt="Sign Out"
                            width={24}
                            height={24}
                            className="w-6 h-6 object-contain opacity-70 group-hover:opacity-100 transition-opacity"
                        />
                    </div>
                    <div className="text-left">
                        <span className="block font-medium text-sm">Sign Out</span>
                        <span className="text-[10px] text-slate-500 group-hover:text-violet-400/70">
                            End Session
                        </span>
                    </div>
                </motion.button>
            </div>
        </div>
    );

    return (
        <>
            {/* Mobile Menu Button */}
            <div className="lg:hidden fixed top-4 left-4 z-50">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={toggleSidebar}
                    className="p-3 glass-elevated text-slate-200 shadow-xl hover:bg-white/10 transition-colors"
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </motion.button>
            </div>

            {/* Desktop Sidebar */}
            <div className="hidden lg:block fixed left-0 top-0 bottom-0 z-40">
                {sidebarContent}
            </div>

            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
                        />
                        <motion.div
                            initial={{ x: -300 }}
                            animate={{ x: 0 }}
                            exit={{ x: -300 }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="lg:hidden fixed left-0 top-0 bottom-0 z-50 shadow-2xl"
                        >
                            {sidebarContent}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
