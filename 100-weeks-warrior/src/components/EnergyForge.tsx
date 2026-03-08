import { useState, useEffect } from 'react';
import { Flame } from 'lucide-react';
import confetti from 'canvas-confetti';

const QUOTES = [
    "Work hard in silence, let your success be the noise.",
    "The only way to do great work is to love what you do.",
    "Har din dominate kar, 700 din baad legend ban ja.",
    "Success is not final, failure is not fatal — courage to continue matters.",
    "Limited time left — mediocrity is not an option.",
    "Aaj ka pain kal ka power banega.",
    "You don’t rise to the level of your goals, you fall to the level of your systems.",
    "Mushkilein tumhe mazboot banati hain — darna mat!",
    "The secret of getting ahead is getting started.",
    "Discipline is choosing between what you want now and what you want most.",
    "Fod de bhai! 700 din mein aag lagani hai.",
    "Rok sake toh rok le, tera waqt ab shuru hota hai.",
    "Your future self is watching you right now through memories.",
    "Mehnat itni shiddat se kar ki kismat bhi ghutne tek de.",
    "Make it happen. Shock everyone.",
    "Khoon aur paseena, bas yahi hai successful hone ka nagina.",
    "No excuses, only execution.",
    "Jalwa dikhane ka waqt aa gaya hai, push your limits!",
    "Pain is temporary, greatness is exactly 100 weeks away.",
    "Ziddi ban. Safalta zidd karne walon ko hi milti hai."
];

export default function EnergyForge() {
    const [quote, setQuote] = useState('');

    const pickQuote = () => {
        setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
    };

    useEffect(() => {
        pickQuote();
        const interval = setInterval(pickQuote, 86400000); // changes daily if left open
        return () => clearInterval(interval);
    }, []);

    const handleIgnite = () => {
        pickQuote();
        if (navigator.vibrate) {
            navigator.vibrate([200, 100, 200]);
        }

        const count = 200;
        const defaults = {
            origin: { y: 0.7 }
        };

        function fire(particleRatio: number, opts: any) {
            confetti(Object.assign({}, defaults, opts, {
                particleCount: Math.floor(count * particleRatio)
            }));
        }

        fire(0.25, { spread: 26, startVelocity: 55, colors: ['#ff0033', '#ffd700'] });
        fire(0.2, { spread: 60, colors: ['#ff0033'] });
        fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
        fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
        fire(0.1, { spread: 120, startVelocity: 45 });
    };

    return (
        <div className="w-full max-w-xl mx-auto p-6 flex flex-col items-center mt-8 space-y-6 z-10 relative">
            <div className="flex items-center space-x-2">
                <Flame className="w-8 h-8 text-neon-red animate-pulse" />
                <h2 className="text-3xl font-black text-white uppercase tracking-widest">Energy Forge</h2>
                <Flame className="w-8 h-8 text-neon-gold animate-pulse" />
            </div>

            <div className="bg-[#111] border-l-4 border-neon-red p-6 rounded relative overflow-hidden shadow-2xl w-full">
                <p className="text-xl font-semibold text-gray-200 italic relative z-10">"{quote}"</p>
            </div>

            <button
                onClick={handleIgnite}
                className="w-full py-4 bg-gradient-to-r from-neon-red to-[#b30024] hover:to-neon-red text-white text-2xl font-black rounded-xl shadow-[0_0_20px_rgba(255,0,51,0.6)] hover:shadow-[0_0_40px_rgba(255,0,51,0.9)] transition-all transform hover:scale-105 active:scale-95 uppercase tracking-widest"
            >
                Ignite Energy
            </button>
        </div>
    );
}
