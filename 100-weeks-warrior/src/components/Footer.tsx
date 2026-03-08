import { EXPECTED_END_DATE } from '../utils/dateUtils';
import { format } from 'date-fns';
import { Share2 } from 'lucide-react';

export default function Footer() {
    const endDateFormatted = format(EXPECTED_END_DATE, 'MMMM do, yyyy');

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: '100 Weeks Warrior',
                    text: 'I am on a 100-week mission to transform my life. Follow my journey!',
                    url: window.location.href,
                });
            } catch (err) {
                console.log('Error sharing:', err);
            }
        } else {
            alert('Share not supported on this browser.');
        }
    };

    return (
        <footer className="w-full text-center py-10 mt-12 border-t border-[#222] z-10 relative flex flex-col items-center">
            <p className="text-gray-400 text-sm tracking-widest uppercase mb-2">
                Mission Complete: <span className="text-neon-gold font-bold">{endDateFormatted}</span>
            </p>
            <h3 className="text-xl font-black text-white italic tracking-wide mb-6">"Make Every Week Count"</h3>

            <button
                onClick={handleShare}
                className="flex items-center space-x-2 text-neon-red hover:text-[#b30024] transition-colors border border-neon-red hover:border-[#b30024] px-4 py-2 rounded-full font-bold uppercase tracking-wider text-sm shadow-[0_0_10px_rgba(255,0,51,0.2)]"
            >
                <Share2 className="w-4 h-4" />
                <span>Share Mission</span>
            </button>
        </footer>
    );
}
