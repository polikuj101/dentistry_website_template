"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppStore } from "@/store";
import { Volume2, VolumeX, Home, BookOpen, Calendar, Activity } from "lucide-react";
import { motion } from "framer-motion";
import clsx from "clsx";

export const Navbar = () => {
    const pathname = usePathname();
    const { soundEnabled, toggleSound } = useAppStore();

    const navItems = [
        { name: "Home", href: "/", icon: Home },
        { name: "Philosophy", href: "/philosophy", icon: BookOpen },
        { name: "Booking", href: "/booking", icon: Calendar },
    ];

    return (
        <motion.nav
            className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 flex items-center gap-1 p-2 rounded-full glass shadow-lg backdrop-blur-xl bg-white/10 border border-white/20"
            initial={{ y: 200, opacity: 0 }}
            animate={{ y: 0, opacity: 1, transition: { delay: 1, duration: 1, ease: [0.33, 1, 0.68, 1] } }}
        >
            {navItems.map((item) => (
                <Link
                    key={item.href}
                    href={item.href}
                    className={clsx(
                        "p-4 rounded-full transition-all duration-300 relative group flex items-center justify-center",
                        pathname === item.href ? "text-deep-charcoal" : "text-deep-charcoal/50 hover:text-deep-charcoal"
                    )}
                    data-magnetic
                >
                    <item.icon size={20} strokeWidth={1.5} />

                    {pathname === item.href && (
                        <motion.div
                            layoutId="nav-pill"
                            className="absolute inset-0 bg-white/40 rounded-full -z-10 border border-white/50"
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                    )}

                    <span className="absolute bottom-full mb-3 px-3 py-1 glass text-deep-charcoal text-xs rounded-full opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none transform translate-y-2 group-hover:translate-y-0">
                        {item.name}
                    </span>
                </Link>
            ))}

            <div className="w-px h-6 bg-deep-charcoal/10 mx-2" />

            <button
                onClick={toggleSound}
                className="p-4 rounded-full text-deep-charcoal/50 hover:text-deep-charcoal transition-colors relative"
                data-magnetic
            >
                {soundEnabled ? <Volume2 size={20} strokeWidth={1.5} /> : <VolumeX size={20} strokeWidth={1.5} />}
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-3 py-1 glass text-deep-charcoal text-xs rounded-full opacity-0 hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    {soundEnabled ? "Mute" : "Unmute"}
                </span>
            </button>
        </motion.nav>
    );
};
