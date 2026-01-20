"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/store";

export const Preloader = () => {
    // We will listen to a custom event dispatched by the video when it's ready
    const { isLoaded, setIsLoaded } = useAppStore();
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Fallback timer in case video fails or is cached
        const fallbackTimer = setTimeout(() => {
            if (progress < 100) setProgress(100);
        }, 3000); // 3s max wait

        const handleVideoReady = () => {
            setProgress(100);
        };

        window.addEventListener('hero-video-ready', handleVideoReady);

        // Simulated progress
        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 90) return prev; // Stall at 90 until video ready
                return prev + Math.floor(Math.random() * 5) + 1;
            });
        }, 50);

        return () => {
            clearTimeout(fallbackTimer);
            clearInterval(timer);
            window.removeEventListener('hero-video-ready', handleVideoReady);
        };
    }, []);

    useEffect(() => {
        if (progress >= 100) {
            const timeout = setTimeout(() => setIsLoaded(true), 800);
            return () => clearTimeout(timeout);
        }
    }, [progress, setIsLoaded]);

    return (
        <AnimatePresence mode="wait">
            {!isLoaded && (
                <motion.div
                    className="fixed inset-0 z-[60] flex items-end justify-between p-6 md:p-10 bg-dental-white text-deep-charcoal"
                    initial={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)" }}
                    exit={{
                        clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
                        transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] }
                    }}
                >
                    <div className="text-6xl md:text-9xl font-space-mono tracking-tighter">
                        {Math.min(progress, 100)}%
                    </div>
                    <div className="text-sm font-space-mono uppercase opacity-50 block text-right">
                        Refractive Precision<br />
                        System Loading
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
