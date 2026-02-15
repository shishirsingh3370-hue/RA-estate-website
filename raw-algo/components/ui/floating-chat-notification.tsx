'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X } from 'lucide-react';
import Link from 'next/link';

export function FloatingChatNotification() {
    const [isVisible, setIsVisible] = useState(false);
    const [isDismissed, setIsDismissed] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (!isDismissed) {
                setIsVisible(true);
                // Optional: Play sound here
            }
        }, 30000); // 30 seconds

        return () => clearTimeout(timer);
    }, [isDismissed]);

    if (isDismissed) return null;

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, x: 100, y: 100 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="fixed bottom-8 right-8 z-[60] flex flex-col items-end"
                >
                    <div className="bg-white/5 backdrop-blur-xl border border-white/20 text-white p-4 rounded-lg shadow-2xl max-w-[300px] mb-4 relative">
                        <button
                            onClick={() => setIsDismissed(true)}
                            className="absolute top-2 right-2 text-white/50 hover:text-white transition-colors"
                        >
                            <X className="w-4 h-4" />
                        </button>
                        <p className="font-bold text-sm mb-1">Welcome to RAW ALGO</p>
                        <p className="text-xs text-silver leading-relaxed mb-3">
                            Looking for iconic architecture? I can help you find or design your perfect space.
                        </p>
                        <Link href="/consultation">
                            <button className="w-full py-2 bg-white text-charcoal text-xs font-bold uppercase tracking-wider hover:bg-silver transition-colors rounded-sm">
                                Chat with Architect
                            </button>
                        </Link>
                    </div>

                    <Link href="/consultation" className="bg-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform cursor-pointer group">
                        <MessageSquare className="w-6 h-6 text-charcoal group-hover:text-black" />
                    </Link>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
