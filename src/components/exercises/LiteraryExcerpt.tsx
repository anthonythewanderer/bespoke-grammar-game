"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen } from "lucide-react";

interface LiteraryExcerptProps {
    title: string;
    author: string;
    year?: string;
    excerpt: string;
    question: string;
    answer?: string;
    showAnswer?: boolean;
}

export function LiteraryExcerpt({
    title,
    author,
    year,
    excerpt,
    question,
    answer,
    showAnswer = false
}: LiteraryExcerptProps) {
    return (
        <Card className="border-2 border-accent/20 bg-gradient-to-br from-accent/5 to-accent/10">
            <CardHeader>
                <div className="flex items-start gap-3">
                    <BookOpen className="h-5 w-5 text-accent mt-1" />
                    <div className="flex-1">
                        <CardTitle className="text-lg">
                            <span className="italic">{title}</span>
                            {year && <span className="text-sm text-muted-foreground ml-2">({year})</span>}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">— {author}</p>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Literary Excerpt */}
                <div className="bg-card/50 rounded-lg p-4 border-l-4 border-accent">
                    <p className="text-sm leading-relaxed italic text-foreground/90">
                        {excerpt}
                    </p>
                </div>

                {/* Analysis Question */}
                <div className="space-y-2">
                    <p className="font-semibold text-sm">Question d'analyse:</p>
                    <p className="text-sm text-muted-foreground">{question}</p>
                </div>

                {/* Answer (if provided and should show) */}
                {answer && showAnswer && (
                    <div className="bg-primary/5 rounded-lg p-3 border border-primary/20">
                        <p className="text-xs font-semibold text-primary mb-1">Réponse:</p>
                        <p className="text-sm text-foreground/80">{answer}</p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
