"use client";
import { useEffect, useRef } from "react";
import { Howl, Howler } from "howler";
import { useAppStore } from "@/store";

export const SoundManager = () => {
    const { soundEnabled } = useAppStore();
    const ambientRef = useRef<Howl | null>(null);

    useEffect(() => {
        ambientRef.current = new Howl({
            src: ["/sounds/ambient.mp3"],
            loop: true,
            volume: 0,
            html5: true, // Force HTML5 Audio for large files
        });

        return () => {
            ambientRef.current?.unload();
        };
    }, []);

    useEffect(() => {
        if (soundEnabled) {
            if (!ambientRef.current?.playing()) {
                ambientRef.current?.play();
            }
            ambientRef.current?.fade(0, 0.3, 2000);
        } else {
            if (ambientRef.current?.playing()) {
                ambientRef.current?.fade(0.3, 0, 1000);
                setTimeout(() => {
                    // Only pause if still disabled (race condition check)
                    // simplified for now
                    if (ambientRef.current?.volume() === 0) ambientRef.current?.pause();
                }, 1000);
            }
        }
    }, [soundEnabled]);

    useEffect(() => {
        const unlockAudio = () => {
            if (Howler.ctx && Howler.ctx.state === 'suspended') {
                Howler.ctx.resume();
            }
        };
        document.addEventListener('click', unlockAudio);
        document.addEventListener('touchstart', unlockAudio);
        return () => {
            document.removeEventListener('click', unlockAudio);
            document.removeEventListener('touchstart', unlockAudio);
        };
    }, []);

    return null;
};
