"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { GraduationCap, BookOpen, Trophy } from "lucide-react";

type DifficultyLevel = "beginner" | "intermediate" | "advanced";

interface DifficultySelectorProps {
    onDifficultyChange?: (level: DifficultyLevel) => void;
    className?: string;
}

export function DifficultySelector({ onDifficultyChange, className = "" }: DifficultySelectorProps) {
    const [difficulty, setDifficulty] = useState<DifficultyLevel>("beginner");

    useEffect(() => {
        // Load saved difficulty from localStorage
        const saved = localStorage.getItem("difficulty-level") as DifficultyLevel;
        if (saved && ["beginner", "intermediate", "advanced"].includes(saved)) {
            setDifficulty(saved);
            onDifficultyChange?.(saved);
        }
    }, [onDifficultyChange]);

    const handleDifficultyChange = (level: DifficultyLevel) => {
        setDifficulty(level);
        localStorage.setItem("difficulty-level", level);
        onDifficultyChange?.(level);
    };

    const levels = [
        {
            id: "beginner" as DifficultyLevel,
            label: "Débutant",
            description: "Grades 6-9",
            icon: BookOpen,
            color: "text-primary"
        },
        {
            id: "intermediate" as DifficultyLevel,
            label: "Intermédiaire",
            description: "Grades 9-10",
            icon: GraduationCap,
            color: "text-secondary"
        },
        {
            id: "advanced" as DifficultyLevel,
            label: "Avancé",
            description: "AP/IB",
            icon: Trophy,
            color: "text-accent"
        }
    ];

    return (
        <div className={`flex flex-col sm:flex-row gap-3 ${className}`}>
            <span className="text-sm font-medium text-muted-foreground self-center">
                Niveau:
            </span>
            <div className="flex gap-2">
                {levels.map((level) => {
                    const Icon = level.icon;
                    const isActive = difficulty === level.id;

                    return (
                        <Button
                            key={level.id}
                            variant={isActive ? "default" : "outline"}
                            size="sm"
                            onClick={() => handleDifficultyChange(level.id)}
                            className={`flex items-center gap-2 ${isActive ? "" : "hover:border-primary/50"}`}
                        >
                            <Icon className={`h-4 w-4 ${isActive ? "" : level.color}`} />
                            <div className="flex flex-col items-start">
                                <span className="text-xs font-semibold">{level.label}</span>
                                <span className="text-[10px] opacity-70">{level.description}</span>
                            </div>
                        </Button>
                    );
                })}
            </div>
        </div>
    );
}
