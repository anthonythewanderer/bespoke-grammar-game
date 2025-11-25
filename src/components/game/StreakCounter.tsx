"use client";

import { motion } from "framer-motion";
import { Flame } from "lucide-react";

interface StreakCounterProps {
    streak: number;
}

const StreakCounter = ({ streak }: StreakCounterProps) => {
    return (
        <div className="flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 px-3 py-1.5 rounded-full">
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    filter: ["brightness(1)", "brightness(1.2)", "brightness(1)"],
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            >
                <Flame className="h-5 w-5 text-orange-500 fill-orange-500" />
            </motion.div>
            <span className="font-bold text-orange-600 dark:text-orange-400">
                {streak} <span className="text-xs font-normal opacity-80">jours</span>
            </span>
        </div>
    );
};

export default StreakCounter;
