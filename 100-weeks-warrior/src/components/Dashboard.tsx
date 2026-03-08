import { motion } from 'framer-motion';
import { calculateProgress } from '../utils/dateUtils';
import { useMemo, useState, useEffect } from 'react';

export default function Dashboard() {
    const [now, setNow] = useState(new Date());

    // Update date every minute to stay accurate
    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 60000);
        return () => clearInterval(timer);
    }, []);

    const progress = useMemo(() => calculateProgress(now), [now]);

    // Circle properties
    const radius = 120;
    const strokeWidth = 16;
    const normalizedRadius = radius - strokeWidth * 2;
    const circumference = normalizedRadius * 2 * Math.PI;
    const strokeDashoffset = circumference - (progress.percentComplete / 100) * circumference;

    return (
        <div className="flex flex-col items-center justify-center p-6 w-full max-w-2xl mx-auto space-y-8 z-10 relative">
            <header className="text-center">
                <h1 className="text-4xl md:text-5xl font-black text-white tracking-widest uppercase mb-2">
                    100 Weeks <span className="text-neon-red">Warrior</span>
                </h1>
                <p className="text-neon-gold text-lg md:text-xl font-semibold tracking-wider">
                    PRAVEEN | {now.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
            </header>

            <div className="relative flex items-center justify-center">
                {/* SVG Progress Ring */}
                <svg
                    height={radius * 2}
                    width={radius * 2}
                    className="transform -rotate-90 drop-shadow-[0_0_15px_rgba(255,215,0,0.5)]"
                >
                    {/* Background Ring */}
                    <circle
                        stroke="#222"
                        fill="transparent"
                        strokeWidth={strokeWidth}
                        r={normalizedRadius}
                        cx={radius}
                        cy={radius}
                    />
                    {/* Progress Ring */}
                    <motion.circle
                        stroke="url(#gradient)"
                        fill="transparent"
                        strokeWidth={strokeWidth}
                        strokeDasharray={circumference + ' ' + circumference}
                        style={{ strokeDashoffset }}
                        strokeLinecap="round"
                        r={normalizedRadius}
                        cx={radius}
                        cy={radius}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset }}
                        transition={{ duration: 2, ease: "easeOut" }}
                    />
                    <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#ffd700" />
                            <stop offset="100%" stopColor="#ff0033" />
                        </linearGradient>
                    </defs>
                </svg>

                {/* Center Text */}
                <div className="absolute flex flex-col items-center justify-center">
                    <span className="text-5xl font-black text-white drop-shadow-md">
                        {progress.percentComplete.toFixed(1)}%
                    </span>
                    <span className="text-sm text-gray-400 uppercase tracking-widest font-semibold mt-1">
                        Complete
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 w-full">
                <div className="bg-[#111] border border-[#333] p-4 rounded-xl text-center shadow-lg">
                    <p className="text-3xl font-black text-neon-gold">{progress.weeksPassed}W {progress.daysPassed % 7}D</p>
                    <p className="text-xs text-gray-400 uppercase font-bold tracking-widest mt-1">Passed</p>
                </div>
                <div className="bg-[#111] border border-[#333] p-4 rounded-xl text-center shadow-lg">
                    <p className="text-3xl font-black text-neon-red">{progress.weeksLeft}W {progress.daysLeft % 7}D</p>
                    <p className="text-xs text-gray-400 uppercase font-bold tracking-widest mt-1">Left</p>
                </div>
            </div>
        </div>
    );
}
