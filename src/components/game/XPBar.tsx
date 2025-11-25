"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useEffect, useState } from "react";

interface XPBarProps {
    currentXP: number;
    maxXP: number;
    level: number;
}

const XPBar = ({ currentXP, maxXP, level }: XPBarProps) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            setProgress((currentXP / maxXP) * 100);
        }, 100);
        return () => clearTimeout(timer);
    }, [currentXP, maxXP]);

    return (
        <div className="w-full max-w-md mx-auto mb-6">
            <div className="flex justify-between items-end mb-2">
                <div className="flex items-center gap-2">
                    <div className="bg-gradient-primary text-white font-bold rounded-full w-8 h-8 flex items-center justify-center shadow-lg border-2 border-white/20">
                        {level}
                    </div>
                    <span className="font-bold text-sm text-muted-foreground uppercase tracking-wider">Niveau</span>
                </div>
                <div className="text-sm font-bold text-primary">
                    {currentXP} <span className="text-muted-foreground">/ {maxXP} XP</span>
                </div>
            </div>

            <div className="h-4 bg-secondary/30 rounded-full overflow-hidden border border-white/10 relative shadow-inner">
                <motion.div
                    className="h-full bg-gradient-to-r from-primary via-purple-500 to-accent relative"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <div className="absolute inset-0 bg-white/20 animate-pulse" />
                    <div className="absolute right-0 top-0 bottom-0 w-1 bg-white/50 shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
                </motion.div>
            </div>
        </div>
    );
};

export default XPBar;
