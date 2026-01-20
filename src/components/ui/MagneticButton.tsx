"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, ReactNode } from "react";
import clsx from "clsx";

interface MagneticButtonProps {
    children: ReactNode;
    className?: string;
    onClick?: () => void;
    variant?: "primary" | "outline" | "ghost";
}

export const MagneticButton = ({ children, className, onClick, variant = "primary" }: MagneticButtonProps) => {
    const ref = useRef<HTMLButtonElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const xSpring = useSpring(x, { stiffness: 100, damping: 10, mass: 0.5 });
    const ySpring = useSpring(y, { stiffness: 100, damping: 10, mass: 0.5 });

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!ref.current) return;
        const { left, top, width, height } = ref.current.getBoundingClientRect();
        const centerX = left + width / 2;
        const centerY = top + height / 2;
        const distanceX = e.clientX - centerX;
        const distanceY = e.clientY - centerY;

        x.set(distanceX * 0.4);
        y.set(distanceY * 0.4);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    const baseStyles = "relative inline-flex items-center justify-center px-10 py-5 rounded-full overflow-hidden group font-space-mono uppercase tracking-widest text-xs transition-colors duration-300";
    const variants = {
        primary: "bg-deep-charcoal text-white hover:text-deep-charcoal",
        outline: "border border-deep-charcoal text-deep-charcoal hover:text-white",
        ghost: "text-deep-charcoal hover:bg-black/5"
    };

    return (
        <motion.button
            ref={ref}
            className={clsx(baseStyles, variants[variant], className)}
            style={{ x: xSpring, y: ySpring }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}
            data-magnetic
        >
            <span className="relative z-10 flex items-center gap-2 pointer-events-none">
                {children}
            </span>

            {/* Liquid Hover Background */}
            <div className={clsx(
                "absolute inset-0 z-0 bg-white rounded-full transition-transform duration-500 ease-[0.19,1,0.22,1]",
                variant === "primary" ? "scale-0 group-hover:scale-110" : "scale-0" // Customize logic
            )} />

            {/* Text Color Swap for Primary is handled by CSS hover:text-deep-charcoal on parent + relative z-10 */}
            {/* Wait, if background becomes white, text must be black (deep-charcoal). Primary is black bg, white text. Hover -> white bg, black text. */}

            {/* If Outline: Border black, text black. Hover -> Fill black? or white? User style "Liquid Art" usually implies fluid fill. */}
            {/* I'll use a simple fill effect. */}

            {variant === "primary" && (
                <div className="absolute inset-0 bg-surgical-chrome scale-y-0 group-hover:scale-y-150 transition-transform duration-500 origin-bottom rounded-[50%]" />
            )}

            {variant === "outline" && (
                <div className="absolute inset-0 bg-deep-charcoal scale-y-0 group-hover:scale-y-150 transition-transform duration-500 origin-bottom rounded-[50%]" />
            )}
        </motion.button>
    );
};
