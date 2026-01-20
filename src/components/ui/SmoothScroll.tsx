"use client";

import { ReactNode, useEffect } from "react";
import Lenis from "lenis";

export const SmoothScroll = ({ children }: { children: ReactNode }) => {
    useEffect(() => {
        // Optimized for performance: duration 0.8 (faster), smoothTouch: false (native mobile)
        const lenis = new Lenis({
            lerp: 0.1,
            duration: 0.8,
            orientation: "vertical",
            gestureOrientation: "vertical",
            smoothWheel: true,
            smoothTouch: false,
            touchMultiplier: 2,
        });

        // Expose lenis to window for usage in other components (e.g. FloatingDock)
        (window as any).lenis = lenis;

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
            // (window as any).lenis = null; // optional cleanup
        };
    }, []);

    return <>{children}</>;
};
