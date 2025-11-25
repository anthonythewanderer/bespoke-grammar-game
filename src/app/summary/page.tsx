"use client";

import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Trophy, Star, Target, TrendingUp, Medal, Award, Crown, Clock } from "lucide-react";
import { useEffect, useState } from "react";
import { useUserInfo } from "@/hooks/useUserInfo";
import bespokeLogo from "@/assets/bespoke-logo.png";

interface TenseScore {
    bestScore: number;
    totalPoints: number;
    attempts: number;
    lastAttempt: string;
}

interface TenseTiming {
    totalTime: number;
    sessions: number;
    lastSession: string;
}

interface PerformanceData {
    imparfait: TenseScore;
    subjonctif: TenseScore;
    imperatif: TenseScore;
    "passe-compose": TenseScore;
}

interface TimingData {
    imparfait: TenseTiming;
    subjonctif: TenseTiming;
    imperatif: TenseTiming;
    "passe-compose": TenseTiming;
    "mixed-review": TenseTiming;
}

const Summary = () => {
    const { userInfo } = useUserInfo();
    const [performanceData, setPerformanceData] = useState<PerformanceData>({
        imparfait: { bestScore: 0, totalPoints: 185, attempts: 0, lastAttempt: "" },
        subjonctif: { bestScore: 0, totalPoints: 145, attempts: 0, lastAttempt: "" },
        imperatif: { bestScore: 0, totalPoints: 135, attempts: 0, lastAttempt: "" },
        "passe-compose": { bestScore: 0, totalPoints: 385, attempts: 0, lastAttempt: "" }
    });

    const [timingData, setTimingData] = useState<TimingData>({
        imparfait: { totalTime: 0, sessions: 0, lastSession: "" },
        subjonctif: { totalTime: 0, sessions: 0, lastSession: "" },
        imperatif: { totalTime: 0, sessions: 0, lastSession: "" },
        "passe-compose": { totalTime: 0, sessions: 0, lastSession: "" },
        "mixed-review": { totalTime: 0, sessions: 0, lastSession: "" }
    });

    useEffect(() => {
        // Load performance data from localStorage
        const imparfaitData = localStorage.getItem("imparfait-score");
        const subjonctifData = localStorage.getItem("subjonctif-score");
        const imperatifData = localStorage.getItem("imperatif-score");
        const passeComposeData = localStorage.getItem("passe-compose-score");

        setPerformanceData({
            imparfait: imparfaitData ? JSON.parse(imparfaitData) : performanceData.imparfait,
            subjonctif: subjonctifData ? JSON.parse(subjonctifData) : performanceData.subjonctif,
            imperatif: imperatifData ? JSON.parse(imperatifData) : performanceData.imperatif,
            "passe-compose": passeComposeData ? JSON.parse(passeComposeData) : performanceData["passe-compose"]
        });

        // Load timing data from localStorage
        const imparfaitTiming = localStorage.getItem("imparfait-timing");
        const subjonctifTiming = localStorage.getItem("subjonctif-timing");
        const imperatifTiming = localStorage.getItem("imperatif-timing");
        const passeComposeTiming = localStorage.getItem("passe-compose-timing");
        const mixedReviewTiming = localStorage.getItem("mixed-review-timing");

        setTimingData({
            imparfait: imparfaitTiming ? JSON.parse(imparfaitTiming) : timingData.imparfait,
            subjonctif: subjonctifTiming ? JSON.parse(subjonctifTiming) : timingData.subjonctif,
            imperatif: imperatifTiming ? JSON.parse(imperatifTiming) : timingData.imperatif,
            "passe-compose": passeComposeTiming ? JSON.parse(passeComposeTiming) : timingData["passe-compose"],
            "mixed-review": mixedReviewTiming ? JSON.parse(mixedReviewTiming) : timingData["mixed-review"]
        });
    }, []);

    const formatTime = (seconds: number) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);

        if (hours > 0) {
            return `${hours}h ${minutes}m`;
        }
        return `${minutes}m`;
    };

    const getBadge = (percentage: number) => {
        if (percentage >= 90) return { name: "Or", icon: Crown, color: "text-yellow-500", bgColor: "bg-yellow-500/10", borderColor: "border-yellow-500/30" };
        if (percentage >= 70) return { name: "Argent", icon: Award, color: "text-gray-400", bgColor: "bg-gray-400/10", borderColor: "border-gray-400/30" };
        if (percentage >= 40) return { name: "Bronze", icon: Medal, color: "text-amber-700", bgColor: "bg-amber-700/10", borderColor: "border-amber-700/30" };
        return null;
    };

    const getNextMilestone = (percentage: number) => {
        if (percentage < 40) return { target: 40, badge: "Bronze" };
        if (percentage < 70) return { target: 70, badge: "Argent" };
        if (percentage < 90) return { target: 90, badge: "Or" };
        return null;
    };

    const totalBestScore = performanceData.imparfait.bestScore +
        performanceData.subjonctif.bestScore +
        performanceData.imperatif.bestScore +
        performanceData["passe-compose"].bestScore;

    const totalPossible = performanceData.imparfait.totalPoints +
        performanceData.subjonctif.totalPoints +
        performanceData.imperatif.totalPoints +
        performanceData["passe-compose"].totalPoints;

    const overallPercentage = totalPossible > 0 ? (totalBestScore / totalPossible) * 100 : 0;

    const getMotivationalMessage = (percentage: number) => {
        const name = userInfo?.name || "";
        if (percentage >= 90) return `Incroyable ${name}! Tu es ${userInfo?.gender === "masculine" ? "un champion" : "une championne"}! 🏆`;
        if (percentage >= 75) return `Excellent travail ${name}! Continue comme ça! 🌟`;
        if (percentage >= 60) return `Très bien ${name}! Tu progresses! 💪`;
        if (percentage >= 40) return `Bon début ${name}! Continue de pratiquer! 📚`;
        if (percentage > 0) return `Continue ${name}! Chaque effort compte! 🎯`;
        return `${userInfo?.gender === "masculine" ? "Prêt" : "Prête"} à commencer ${name}? Fais ton premier exercice! 🚀`;
    };

    const tenses = [
        {
            name: "L'Imparfait",
            key: "imparfait" as keyof PerformanceData,
            color: "primary",
            icon: Target,
            path: "/imparfait"
        },
        {
            name: "Le Subjonctif",
            key: "subjonctif" as keyof PerformanceData,
            color: "accent",
            icon: Star,
            path: "/subjonctif"
        },
        {
            name: "L'Impératif",
            key: "imperatif" as keyof PerformanceData,
            color: "success",
            icon: TrendingUp,
            path: "/imperatif"
        },
        {
            name: "Le Passé Composé",
            key: "passe-compose" as keyof PerformanceData,
            color: "accent",
            icon: Trophy,
            path: "/passe-compose"
        }
    ];

    const totalBadges = tenses.reduce((count, tense) => {
        const data = performanceData[tense.key];
        const percentage = data.totalPoints > 0 ? (data.bestScore / data.totalPoints) * 100 : 0;
        return count + (getBadge(percentage) ? 1 : 0);
    }, 0);

    const totalTimeSpent = timingData.imparfait.totalTime +
        timingData.subjonctif.totalTime +
        timingData.imperatif.totalTime +
        timingData["passe-compose"].totalTime +
        timingData["mixed-review"].totalTime;

    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/10">
            <div className="container mx-auto px-4 py-8">
                <div className="flex items-center justify-between mb-6">
                    <Link href="/">
                        <Button variant="ghost">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Retour
                        </Button>
                    </Link>
                    <Image src={bespokeLogo} alt="Bespoke Learning" className="h-8 w-auto" />
                </div>

                <div className="max-w-4xl mx-auto space-y-6">
                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent flex items-center justify-center gap-3">
                            <Trophy className="h-10 w-10 text-primary" />
                            Tes Résultats, {userInfo?.name || ""}!
                        </h1>
                        <p className="text-lg text-muted-foreground">
                            Voici ton parcours d'apprentissage
                        </p>
                    </div>

                    {/* Overall Performance Card */}
                    <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
                        <CardHeader>
                            <CardTitle className="text-2xl flex items-center gap-2">
                                <Trophy className="h-6 w-6 text-primary" />
                                Performance Globale
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <div className="flex justify-between mb-2">
                                    <span className="font-semibold">Score Total</span>
                                    <span className="text-xl font-bold text-primary">
                                        {totalBestScore} / {totalPossible}
                                    </span>
                                </div>
                                <Progress value={overallPercentage} className="h-3" />
                                <p className="text-sm text-muted-foreground mt-1">
                                    {overallPercentage.toFixed(1)}% de réussite
                                </p>
                            </div>
                            <div className="bg-primary/10 p-4 rounded-lg text-center">
                                <p className="text-lg font-semibold">{getMotivationalMessage(overallPercentage)}</p>
                            </div>

                            {/* Total Time Spent */}
                            {totalTimeSpent > 0 && (
                                <div className="bg-accent/10 p-4 rounded-lg border border-accent/20">
                                    <div className="flex items-center justify-center gap-2">
                                        <Clock className="h-5 w-5 text-accent" />
                                        <span className="text-sm font-semibold">Temps total de pratique:</span>
                                        <span className="text-lg font-bold text-accent">{formatTime(totalTimeSpent)}</span>
                                    </div>
                                </div>
                            )}

                            {/* Badges Earned Section */}
                            <div className="border-t pt-4">
                                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                    <Trophy className="h-5 w-5" />
                                    Badges Gagnés: {totalBadges}/4
                                </h3>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                    {tenses.map((tense) => {
                                        const data = performanceData[tense.key];
                                        const percentage = data.totalPoints > 0 ? (data.bestScore / data.totalPoints) * 100 : 0;
                                        const badge = getBadge(percentage);

                                        if (badge) {
                                            const BadgeIcon = badge.icon;
                                            return (
                                                <div key={tense.key} className={`${badge.bgColor} ${badge.borderColor} border-2 p-3 rounded-lg text-center`}>
                                                    <BadgeIcon className={`h-8 w-8 mx-auto mb-1 ${badge.color}`} />
                                                    <p className="text-xs font-semibold">{badge.name}</p>
                                                    <p className="text-xs text-muted-foreground">{tense.name}</p>
                                                </div>
                                            );
                                        } else {
                                            return (
                                                <div key={tense.key} className="bg-muted/50 border-2 border-muted p-3 rounded-lg text-center opacity-50">
                                                    <Medal className="h-8 w-8 mx-auto mb-1 text-muted-foreground" />
                                                    <p className="text-xs text-muted-foreground">Pas encore</p>
                                                    <p className="text-xs text-muted-foreground">{tense.name}</p>
                                                </div>
                                            );
                                        }
                                    })}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Individual Tense Performance */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold mb-4">Détails par Temps</h2>
                        {tenses.map((tense) => {
                            const data = performanceData[tense.key];
                            const timing = timingData[tense.key];
                            const percentage = data.totalPoints > 0 ? (data.bestScore / data.totalPoints) * 100 : 0;
                            const Icon = tense.icon;
                            const badge = getBadge(percentage);
                            const nextMilestone = getNextMilestone(percentage);

                            return (
                                <Card key={tense.key} className="border-2 hover:border-primary/30 transition-colors">
                                    <CardHeader>
                                        <CardTitle className="flex items-center justify-between">
                                            <span className="flex items-center gap-2">
                                                <Icon className={`h-5 w-5 text-${tense.color}`} />
                                                {tense.name}
                                            </span>
                                            <div className="flex items-center gap-2">
                                                {badge && (
                                                    <div className={`${badge.bgColor} ${badge.borderColor} border-2 px-3 py-1 rounded-full flex items-center gap-1`}>
                                                        <badge.icon className={`h-4 w-4 ${badge.color}`} />
                                                        <span className="text-xs font-semibold">{badge.name}</span>
                                                    </div>
                                                )}
                                                <Link href={tense.path}>
                                                    <Button variant="outline" size="sm">
                                                        Pratiquer
                                                    </Button>
                                                </Link>
                                            </div>
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-3">
                                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                            <div className="bg-muted p-3 rounded-lg">
                                                <p className="text-sm text-muted-foreground">Meilleur Score</p>
                                                <p className="text-2xl font-bold text-primary">
                                                    {data.bestScore} / {data.totalPoints}
                                                </p>
                                            </div>
                                            <div className="bg-muted p-3 rounded-lg">
                                                <p className="text-sm text-muted-foreground">Nombre d'essais</p>
                                                <p className="text-2xl font-bold">{data.attempts}</p>
                                            </div>
                                            {timing.totalTime > 0 && (
                                                <div className="bg-muted p-3 rounded-lg">
                                                    <div className="flex items-center gap-1 mb-1">
                                                        <Clock className="h-3 w-3 text-muted-foreground" />
                                                        <p className="text-sm text-muted-foreground">Temps pratiqué</p>
                                                    </div>
                                                    <p className="text-2xl font-bold text-accent">{formatTime(timing.totalTime)}</p>
                                                    <p className="text-xs text-muted-foreground">{timing.sessions} session{timing.sessions > 1 ? 's' : ''}</p>
                                                </div>
                                            )}
                                        </div>
                                        <div>
                                            <Progress value={percentage} className="h-2" />
                                            <p className="text-sm text-muted-foreground mt-1">
                                                {percentage.toFixed(1)}% de réussite
                                            </p>
                                        </div>

                                        {nextMilestone && (
                                            <div className="bg-accent/10 p-3 rounded-lg border border-accent/20">
                                                <p className="text-sm font-semibold text-accent">
                                                    🎯 Prochain Badge: {nextMilestone.badge}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    Atteins {nextMilestone.target}% pour débloquer!
                                                </p>
                                            </div>
                                        )}

                                        {badge && percentage >= 90 && (
                                            <div className="bg-yellow-500/10 p-3 rounded-lg border-2 border-yellow-500/30 text-center">
                                                <p className="text-sm font-bold text-yellow-600">
                                                    🏆 Maîtrise Complète! Excellent {userInfo?.name || ""}!
                                                </p>
                                            </div>
                                        )}

                                        {data.lastAttempt && (
                                            <p className="text-xs text-muted-foreground">
                                                Dernier essai: {new Date(data.lastAttempt).toLocaleDateString("fr-FR")}
                                            </p>
                                        )}
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>

                    {/* Tips Section */}
                    <Card className="bg-accent/10 border-2 border-accent/30">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                💡 Conseils pour Progresser
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <ul className="space-y-2 list-disc list-inside">
                                <li>Pratique régulièrement - même 10 minutes par jour font la différence!</li>
                                <li>Utilise le bouton "Aide Verbes Irréguliers" pendant les exercices</li>
                                <li>Relis les leçons avant de faire les exercices</li>
                                <li>N'hésite pas à refaire les exercices pour améliorer ton score</li>
                                <li>Les erreurs sont des opportunités d'apprentissage - ne te décourage pas!</li>
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Summary;
