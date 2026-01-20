"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import clsx from "clsx";

interface TextRevealProps {
    children: string;
    className?: string;
    delay?: number;
    as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
}

export const TextReveal = ({ children, className, delay = 0, as = "div" }: TextRevealProps) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10%" });
    const words = children.split(" ");

    const Component = as as any;

    return (
        <Component ref={ref} className={clsx("inline-flex flex-wrap gap-x-[0.25em] leading-[0.9]", className)}>
            {words.map((word, i) => (
                <span key={i} className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em]">
                    <motion.span
                        className="inline-block origin-bottom-left"
                        initial={{ y: "110%", rotate: 2 }}
                        animate={isInView ? { y: 0, rotate: 0 } : { y: "110%", rotate: 2 }}
                        transition={{
                            duration: 1.5,
                            ease: [0.22, 1, 0.36, 1], // Custom easing
                            delay: delay + (i * 0.08)
                        }}
                    >
                        {word}
                    </motion.span>
                </span>
            ))}
        </Component>
    );
};
