import { useEffect, useState, useMemo } from 'react';

import { loadFirePreset } from '@tsparticles/preset-fire';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { calculateProgress } from './utils/dateUtils';
import Dashboard from './components/Dashboard';
import WeeksGrid from './components/WeeksGrid';
import EnergyForge from './components/EnergyForge';
import Footer from './components/Footer';

function App() {
    const [init, setInit] = useState(false);
    const [warriorMode, setWarriorMode] = useState(() => {
        return localStorage.getItem('100w_warrior_mode') === 'true';
    });

    const [now, setNow] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 60000);
        return () => clearInterval(timer);
    }, []);

    const progress = useMemo(() => calculateProgress(now), [now]);

    useEffect(() => {
        initParticlesEngine(async (engine) => {
            await loadFirePreset(engine);
        }).then(() => {
            setInit(true);
        });
    }, []);

    const toggleWarriorMode = () => {
        const newVal = !warriorMode;
        setWarriorMode(newVal);
        localStorage.setItem('100w_warrior_mode', String(newVal));
    };

    return (
        <div className={`min-h-screen bg-background text-white font-sans relative overflow-x-hidden transition-colors duration-1000 ${warriorMode ? 'bg-[#1a0000]' : ''}`}>

            {/* Background Particles */}
            {init && (
                <Particles
                    id="tsparticles"
                    options={{
                        preset: "fire",
                        background: {
                            color: {
                                value: "transparent",
                            },
                        },
                        particles: {
                            number: {
                                value: warriorMode ? 60 : 20, // 2x intensity when warrior mode is on
                            },
                            opacity: {
                                value: warriorMode ? 0.8 : 0.4,
                            },
                            color: {
                                value: ["#ff0033", "#ffd700"]
                            }
                        },
                    }}
                    className="absolute inset-0 pointer-events-none z-0 mix-blend-screen"
                />
            )}

            {/* Warrior Mode Tint Overlay */}
            <AnimatePresence>
                {warriorMode && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.15 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-neon-red z-[1] pointer-events-none mix-blend-overlay animate-pulse-fast"
                    />
                )}
            </AnimatePresence>

            {/* Main Content */}
            <div className="relative z-10 max-w-4xl mx-auto w-full flex flex-col items-center pt-12 pb-6 px-4">

                {/* Warrior Toggle */}
                <button
                    onClick={toggleWarriorMode}
                    className={`absolute top-4 right-4 p-3 rounded-full border-2 transition-all shadow-lg ${warriorMode ? 'border-neon-red bg-[#ff003322] shadow-[0_0_20px_rgba(255,0,51,0.8)] animate-pulse' : 'border-[#333] bg-[#111] text-gray-400 hover:text-white'}`}
                    title="Toggle Warrior Mode"
                >
                    <Flame className={`w-5 h-5 ${warriorMode ? 'text-neon-red' : ''}`} />
                </button>

                <Dashboard />

                <div className="w-full max-w-2xl h-px bg-gradient-to-r from-transparent via-[#333] to-transparent my-10"></div>

                <WeeksGrid weeksPassed={progress.weeksPassed} daysPassed={progress.daysPassed} />

                <div className="w-full max-w-2xl h-px bg-gradient-to-r from-transparent via-[#333] to-transparent my-10"></div>

                <EnergyForge />

                <Footer />
            </div>
        </div>
    );
}

export default App;
