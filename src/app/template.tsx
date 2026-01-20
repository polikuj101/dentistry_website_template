"use client";
import { motion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
    return (
        <>
            <motion.div
                className="fixed inset-0 z-[90] bg-surgical-chrome pointer-events-none"
                initial={{ scaleY: 1 }}
                animate={{ scaleY: 0 }}
                transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
                style={{ originY: 0 }}
            />
            {children}
        </>
    );
}
