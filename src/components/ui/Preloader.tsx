"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/store";

export const Preloader = () => {
    const [progress, setProgress] = useState(0);
    const { isLoaded, setIsLoaded } = useAppStore();

    useEffect(() => {
        // Simulate loading. In real app, we might wait for assets.
        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(timer);
                    return 100;
                }
                // Non-linear progress simulation?
                return prev + Math.floor(Math.random() * 5) + 1;
            });
        }, 50);

        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        if (progress >= 100) {
            // Small delay before lifting curtain
            const timeout = setTimeout(() => setIsLoaded(true), 800);
            return () => clearTimeout(timeout);
        }
    }, [progress, setIsLoaded]);

    return (
        <AnimatePresence mode="wait">
            {!isLoaded && (
                <motion.div
                    className="fixed inset-0 z-[60] flex items-end justify-between p-10 bg-dental-white text-deep-charcoal"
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
