import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import { addWeeks, addDays, format, isBefore, isSameDay, startOfDay } from 'date-fns';
import { MISSION_START, TOTAL_WEEKS } from '../utils/dateUtils';

interface WeeksGridProps {
    weeksPassed: number;
    daysPassed: number;
}

export default function WeeksGrid({ weeksPassed, daysPassed }: WeeksGridProps) {
    const [selectedWeek, setSelectedWeek] = useState<number | null>(null);
    const weeks = useMemo(() => Array.from({ length: TOTAL_WEEKS }).map((_, i) => i), []);

    return (
        <div className="w-full max-w-2xl mx-auto p-6 flex flex-col items-center">
            <h2 className="text-2xl font-black text-white uppercase tracking-wider mb-6">
                Life in 100 Weeks
            </h2>
            <div className="grid grid-cols-10 gap-2 w-full aspect-square max-w-[400px]">
                {weeks.map((weekIndex) => {
                    const isPast = weekIndex < weeksPassed;
                    const isCurrent = weekIndex === weeksPassed;
                    const weekDate = addWeeks(MISSION_START, weekIndex);
                    const tooltipText = `Week ${weekIndex + 1}: ${format(weekDate, 'MMM d, yyyy')}`;

                    const fillPercent = isCurrent ? Math.floor(((daysPassed % 7) / 7) * 100) : 0;

                    return (
                        <motion.button
                            key={weekIndex}
                            onClick={() => setSelectedWeek(weekIndex)}
                            title={tooltipText}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: weekIndex * 0.005 }}
                            className={`
                rounded relative group cursor-crosshair w-full pt-[100%] overflow-hidden
                ${isPast ? 'bg-gradient-to-br from-neon-red to-neon-gold shadow-[0_0_8px_rgba(255,0,51,0.5)]' : ''}
                ${isCurrent ? 'border-2 border-neon-gold animate-pulse-fast shadow-[0_0_12px_rgba(255,215,0,0.8)]' : ''}
                ${!isPast && !isCurrent ? 'border border-[#333] bg-transparent' : ''}
              `}
                        >
                            {isCurrent && fillPercent > 0 && (
                                <div
                                    className="absolute bottom-0 left-0 w-full bg-gradient-to-br from-neon-red to-neon-gold opacity-80"
                                    style={{ height: `${fillPercent}%` }}
                                />
                            )}
                        </motion.button>
                    );
                })}
            </div>

            {/* Popup Modal */}
            <AnimatePresence>
                {selectedWeek !== null && (
                    <div className="fixed inset-0 flex items-center justify-center z-50 px-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
                            onClick={() => setSelectedWeek(null)}
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="bg-[#111] border-2 border-[#333] shadow-[0_0_40px_rgba(255,0,51,0.3)] rounded-2xl p-6 md:p-8 max-w-sm w-full relative z-10 text-center"
                        >
                            {(() => {
                                const weekDate = addWeeks(MISSION_START, selectedWeek);
                                const isPast = selectedWeek < weeksPassed;
                                const isCurrent = selectedWeek === weeksPassed;

                                let statusColor = "text-gray-400";
                                let statusText = "FUTURE WEEK";
                                if (isPast) { statusColor = "text-neon-gold"; statusText = "COMPLETED"; }
                                if (isCurrent) { statusColor = "text-neon-red animate-pulse"; statusText = "CURRENT WEEK"; }



                                return (
                                    <>
                                        <button
                                            onClick={() => setSelectedWeek(null)}
                                            className="absolute top-4 right-4 text-gray-400 hover:text-white"
                                        >
                                            ✕
                                        </button>

                                        <h3 className="text-3xl font-black text-white mb-1">Week {selectedWeek + 1}</h3>
                                        <p className="text-gray-400 font-semibold mb-6">{format(weekDate, 'MMMM do, yyyy')}</p>

                                        <div className={`text-sm font-black tracking-widest uppercase mb-6 ${statusColor}`}>
                                            {statusText}
                                        </div>

                                        <div className="grid grid-cols-7 gap-2 mt-6">
                                            {Array.from({ length: 7 }).map((_, dayIndex) => {
                                                const dayDate = addDays(weekDate, dayIndex);
                                                const today = startOfDay(new Date());
                                                const currentDay = startOfDay(dayDate);

                                                const isDayPast = isBefore(currentDay, today);
                                                const isDayToday = isSameDay(currentDay, today);

                                                let dayClass = "bg-[#111] border-[#333] text-gray-500"; // future
                                                if (isDayPast) dayClass = "bg-gradient-to-br from-neon-red to-neon-gold text-white shadow-[0_0_8px_rgba(255,0,51,0.5)] border-transparent";
                                                if (isDayToday) dayClass = "border-neon-gold border-2 text-white shadow-[0_0_12px_rgba(255,215,0,0.8)]";

                                                return (
                                                    <div key={dayIndex} className={`flex flex-col items-center justify-center py-3 rounded border ${dayClass}`}>
                                                        <span className={`text-[10px] uppercase font-bold tracking-tighter opacity-80 ${isDayToday ? 'text-neon-gold' : ''}`}>{format(dayDate, 'EEE')}</span>
                                                        <span className="text-xl font-black mt-1">{format(dayDate, 'd')}</span>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </>
                                );
                            })()}
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
