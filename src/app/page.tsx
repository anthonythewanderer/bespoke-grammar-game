"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Brain, Megaphone, Calendar, BarChart3, Settings, Shuffle, Trophy, Star, Lock } from "lucide-react";
import { useUserInfo } from "@/hooks/useUserInfo";
import StreakCounter from "@/components/game/StreakCounter";
import XPBar from "@/components/game/XPBar";
import PageTransition from "@/components/ui/PageTransition";

const Index = () => {
    const router = useRouter();
    const { userInfo, isLoading } = useUserInfo();

    // Redirect to welcome page if no user info exists
    useEffect(() => {
        if (!isLoading && !userInfo) {
            router.push("/welcome");
        }
    }, [userInfo, isLoading, router]);

    // Mock data - in a real app this would come from context/db
    const userLevel = 5;
    const currentXP = 750;
    const maxXP = 1000;
    const streak = 3;

    const quests = [
        {
            id: "imparfait",
            title: "L'Imparfait",
            description: "Le passé descriptif",
            icon: BookOpen,
            color: "from-primary to-primary/60",
            path: "/imparfait",
            unlocked: true,
            stars: 2
        },
        {
            id: "subjonctif",
            title: "Le Subjonctif",
            description: "Le mode du doute",
            icon: Brain,
            color: "from-secondary to-secondary/60",
            path: "/subjonctif",
            unlocked: true,
            stars: 1
        },
        {
            id: "imperatif",
            title: "L'Impératif",
            description: "Donner des ordres",
            icon: Megaphone,
            color: "from-accent to-accent/60",
            path: "/imperatif",
            unlocked: true,
            stars: 3
        },
        {
            id: "passe-compose",
            title: "Passé Composé",
            description: "Le passé narratif",
            icon: Calendar,
            color: "from-success to-success/60",
            path: "/passe-compose",
            unlocked: true,
            stars: 0
        },
        {
            id: "mixed-review",
            title: "Révision Mixte",
            description: "Le défi ultime",
            icon: Shuffle,
            color: "from-purple-500 to-purple-700",
            path: "/mixed-review",
            unlocked: userLevel >= 3,
            stars: 0
        }
    ];

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    // Show loading state while checking for user info
    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-muted-foreground">Chargement...</p>
                </div>
            </div>
        );
    }

    // Don't render if no user info (will redirect)
    if (!userInfo) {
        return null;
    }

    return (
        <PageTransition className="min-h-screen p-4 md:p-8">
            <div className="max-w-6xl mx-auto space-y-8">
                {/* Header Section */}
                <header className="flex flex-col md:flex-row justify-between items-center gap-4 bg-card/50 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-xl">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-gradient-bespoke flex items-center justify-center text-2xl font-bold text-white shadow-lg border-2 border-white/20">
                            {userInfo.name.charAt(0)}
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gradient">
                                Bonjour, {userInfo.name}!
                            </h1>
                            <p className="text-muted-foreground">Prêt pour ta quête du jour?</p>
                        </div>
                    </div>

                    <div className="flex flex-col items-end gap-2 w-full md:w-auto">
                        <StreakCounter streak={streak} />
                        <div className="w-full md:w-64">
                            <XPBar currentXP={currentXP} maxXP={maxXP} level={userLevel} />
                        </div>
                    </div>
                </header>

                {/* Quest Map Grid */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {quests.map((quest) => (
                        <motion.div key={quest.id} variants={item}>
                            <Link href={quest.unlocked ? quest.path : "#"} className={!quest.unlocked ? "cursor-not-allowed" : ""}>
                                <div className={`relative group h-full transition-all duration-300 ${quest.unlocked ? 'hover:-translate-y-2 hover:shadow-2xl' : 'opacity-70 grayscale'}`}>
                                    <div className={`absolute inset-0 bg-gradient-to-br ${quest.color} rounded-2xl opacity-10 group-hover:opacity-20 transition-opacity`} />

                                    <Card className="h-full bg-card/80 backdrop-blur-sm border-2 border-transparent group-hover:border-primary/20 overflow-hidden">
                                        <CardHeader className="relative z-10">
                                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${quest.color} flex items-center justify-center text-white shadow-lg mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                                <quest.icon className="w-6 h-6" />
                                            </div>
                                            <CardTitle className="text-xl flex justify-between items-center">
                                                {quest.title}
                                                {!quest.unlocked && <Lock className="w-5 h-5 text-muted-foreground" />}
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="relative z-10">
                                            <p className="text-muted-foreground mb-4">{quest.description}</p>

                                            {quest.unlocked && (
                                                <div className="flex gap-1">
                                                    {[1, 2, 3].map((star) => (
                                                        <Star
                                                            key={star}
                                                            className={`w-5 h-5 ${star <= quest.stars ? "text-yellow-400 fill-yellow-400" : "text-muted/30"}`}
                                                        />
                                                    ))}
                                                </div>
                                            )}

                                            {!quest.unlocked && (
                                                <div className="text-xs font-bold text-muted-foreground bg-muted/50 py-1 px-2 rounded inline-block">
                                                    Débloque au niveau 3
                                                </div>
                                            )}
                                        </CardContent>
                                    </Card>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Bottom Menu */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Link href="/summary">
                        <Card className="card-hover bg-gradient-to-br from-card to-accent/5 border-2 border-accent/20">
                            <CardContent className="flex items-center gap-4 p-6">
                                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                                    <BarChart3 className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">Statistiques</h3>
                                    <p className="text-sm text-muted-foreground">Voir ta progression détaillée</p>
                                </div>
                            </CardContent>
                        </Card>
                    </Link>

                    <Link href="/welcome">
                        <Card className="card-hover bg-gradient-to-br from-card to-primary/5 border-2 border-primary/20">
                            <CardContent className="flex items-center gap-4 p-6">
                                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                                    <Settings className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">Paramètres</h3>
                                    <p className="text-sm text-muted-foreground">Gérer ton profil</p>
                                </div>
                            </CardContent>
                        </Card>
                    </Link>
                </div>
            </div>
        </PageTransition>
    );
};

export default Index;
