import type { Metadata } from 'next';
import { Orbitron, Space_Grotesk, Sacramento } from 'next/font/google';
import './globals.css';
import NeuralBackground from '@/components/ui/flow-field-background';

const orbitron = Orbitron({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700', '800', '900'],
    display: 'swap',
    variable: '--font-orbitron'
});

const spaceGrotesk = Space_Grotesk({
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-space-grotesk'
});

const sacramento = Sacramento({
    subsets: ['latin'],
    weight: ['400'],
    display: 'swap',
    variable: '--font-sacramento'
});

export const metadata: Metadata = {
    title: 'Human Digital Twin | AI Healthcare Platform',
    description: 'AI-Powered Preventive Healthcare Simulation Platform - Create your personalized digital twin for health monitoring and prediction',
    keywords: ['digital twin', 'healthcare', 'AI', 'health monitoring', 'preventive medicine'],
    authors: [{ name: 'Human Digital Twin Team' }],
};

export const viewport = {
    width: 'device-width',
    initialScale: 1,
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={`${orbitron.variable} ${spaceGrotesk.variable} ${sacramento.variable}`}>
            <body className={`${spaceGrotesk.className} antialiased font-sans`}>
                <div className="min-h-screen relative">
                    <NeuralBackground
                        color="#8b5cf6"
                        trailOpacity={0.4}
                        particleCount={600}
                        speed={0.5}
                        className="fixed inset-0 z-[-1]"
                    />
                    {children}
                </div>
            </body>
        </html>
    );
}
