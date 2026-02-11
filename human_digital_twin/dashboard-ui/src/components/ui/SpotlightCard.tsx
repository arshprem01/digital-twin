'use client';

import React, { useRef, useState } from 'react';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    className?: string;
    spotlightColor?: string;
}

export default function SpotlightCard({
    children,
    className = "",
    spotlightColor = "rgba(13, 184, 211, 0.35)", // Kept for prop compatibility, though unused
    ...props
}: SpotlightCardProps) {
    return (
        <div
            className={`relative overflow-hidden glass-card ${className}`}
            {...props}
        >
            {/* Content */}
            <div className="relative z-10 h-full">
                {children}
            </div>
        </div>
    );
}
