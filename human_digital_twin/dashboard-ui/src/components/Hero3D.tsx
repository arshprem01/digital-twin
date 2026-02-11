'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';
import { Points, PointMaterial } from '@react-three/drei';

export function ParticleHuman() {
    const count = 4000;
    const items = useMemo(() => {
        const positions = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            const theta = THREE.MathUtils.randFloatSpread(360);
            const phi = THREE.MathUtils.randFloatSpread(360);

            // Sphere-like distribution representing the digital human essence
            const x = 2.2 * Math.sin(theta) * Math.cos(phi);
            const y = 2.2 * Math.sin(theta) * Math.sin(phi);
            const z = 2.2 * Math.cos(theta);

            positions[i * 3] = x;
            positions[i * 3 + 1] = y;
            positions[i * 3 + 2] = z;
        }
        return positions;
    }, []);

    const points = useRef<THREE.Points>(null!);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        // Gentle rotation
        points.current.rotation.y = time * 0.08;
        points.current.rotation.x = time * 0.04;

        // Subtle breathing effect
        const scale = 1 + Math.sin(time * 0.8) * 0.03;
        points.current.scale.set(scale, scale, scale);
    });

    return (
        <points ref={points}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={items.length / 3}
                    array={items}
                    itemSize={3}
                />
            </bufferGeometry>
            <PointMaterial
                transparent
                color="#3b82f6"
                size={0.025}
                sizeAttenuation={true}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
                opacity={0.8}
            />
        </points>
    );
}

// Inner glowing core
function GlowingCore() {
    const meshRef = useRef<THREE.Mesh>(null!);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        // Pulsing glow effect
        const scale = 0.4 + Math.sin(time * 1.2) * 0.05;
        meshRef.current.scale.set(scale, scale, scale);
    });

    return (
        <mesh ref={meshRef}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshBasicMaterial
                color="#60a5fa"
                transparent
                opacity={0.15}
            />
        </mesh>
    );
}

// Orbiting rings
function OrbitRing({ radius, speed, color }: { radius: number; speed: number; color: string }) {
    const ringRef = useRef<THREE.Mesh>(null!);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        ringRef.current.rotation.z = time * speed;
        ringRef.current.rotation.x = time * speed * 0.3;
    });

    return (
        <mesh ref={ringRef}>
            <torusGeometry args={[radius, 0.008, 16, 100]} />
            <meshBasicMaterial color={color} transparent opacity={0.4} />
        </mesh>
    );
}

export default function Hero3D() {
    return (
        <div className="absolute inset-0 z-0">
            <Canvas
                camera={{ position: [0, 0, 5], fov: 60 }}
                gl={{ antialias: true, alpha: true }}
                style={{ background: 'transparent' }}
            >
                <ambientLight intensity={0.6} />
                <pointLight position={[10, 10, 10]} intensity={0.5} />

                <GlowingCore />
                <ParticleHuman />

                {/* Orbiting rings for tech aesthetic */}
                <OrbitRing radius={2.8} speed={0.15} color="#3b82f6" />
                <OrbitRing radius={3.2} speed={-0.1} color="#8b5cf6" />
                <OrbitRing radius={3.6} speed={0.08} color="#06b6d4" />

                {/* Light fog for depth - using light color */}
                <fog attach="fog" args={['#f0f9ff', 4, 12]} />
            </Canvas>
        </div>
    );
}
