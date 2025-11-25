"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { MultipleChoice } from "@/components/exercises/MultipleChoice";
import { FillInTheBlank } from "@/components/exercises/FillInTheBlank";
import { ConjugationTable } from "@/components/exercises/ConjugationTable";
import { SentenceConstruction } from "@/components/exercises/SentenceConstruction";
import { IrregularVerbHint } from "@/components/IrregularVerbHint";
import { useUserInfo } from "@/hooks/useUserInfo";
import { useExerciseTimer } from "@/hooks/useExerciseTimer";
import { shuffleArray, getExerciseChunk, getTotalChunks } from "@/lib/exerciseUtils";
import { motion, AnimatePresence } from "framer-motion";
import PageTransition from "@/components/ui/PageTransition";
import LevelUpModal from "@/components/game/LevelUpModal";
import confetti from "canvas-confetti";

const Imperatif = () => {
    const { userInfo } = useUserInfo();
    useExerciseTimer("imperatif");
    const [showExercise, setShowExercise] = useState(false);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [currentChunk, setCurrentChunk] = useState(0);
    const [score, setScore] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState("");
    const [fillAnswer, setFillAnswer] = useState("");
    const [conjugationAnswers, setConjugationAnswers] = useState<Record<string, string>>({});
    const [storyAnswers, setStoryAnswers] = useState<Record<number, string>>({});
    const [showFeedback, setShowFeedback] = useState(false);
    const [showLevelUp, setShowLevelUp] = useState(false);

    const exercises = [
        {
            type: "multiple-choice",
            question: "Comment dit-on 'Finish your homework!' en français?",
            options: ["Finis tes devoirs!", "Finit tes devoirs!", "Finissez tes devoirs!", "Finir tes devoirs!"],
            correct: "Finis tes devoirs!",
            explanation: "On utilise 'finis' pour 'tu' à l'impératif.",
            points: 10
        },
        {
            type: "fill-blank",
            question: "_____ (faire - tu) attention en classe!",
            correct: "Fais",
            explanation: "Impératif de 'faire' pour 'tu' = Fais!",
            points: 10
        },
        {
            type: "multiple-choice",
            question: "Quelle est la forme correcte? (dire à votre professeur d'attendre)",
            options: ["Attends!", "Attendez!", "Attendons!", "Attendre!"],
            correct: "Attendez!",
            explanation: "On utilise 'vous' pour parler poliment.",
            points: 10
        },
        {
            type: "fill-blank",
            question: "_____ (choisir - vous) votre menu!",
            correct: "Choisissez",
            explanation: "Verbe du 2e groupe à l'impératif.",
            points: 10
        },
        {
            type: "multiple-choice",
            question: "Transforme: 'Tu ranges ta chambre' → impératif",
            options: ["Range ta chambre!", "Ranges ta chambre!", "Ranger ta chambre!", "Rangeant ta chambre!"],
            correct: "Range ta chambre!",
            explanation: "Les verbes en -er perdent le 's' pour 'tu' à l'impératif!",
            points: 10
        },
        {
            type: "conjugation",
            verb: "être",
            tense: "impératif",
            correctAnswers: {
                "tu": "sois",
                "nous": "soyons",
                "vous": "soyez"
            },
            explanation: "Être est irrégulier à l'impératif.",
            points: 15
        },
        {
            type: "fill-blank",
            question: "_____ (aller - nous) au cinéma!",
            correct: "Allons",
            explanation: "Suggestion de groupe = 'nous' à l'impératif.",
            points: 10
        },
        {
            type: "sentence",
            instruction: "Forme une phrase à l'impératif négatif:",
            words: ["ne", "parle", "pas", "en", "classe"],
            correctOrder: ["ne", "parle", "pas", "en", "classe"],
            explanation: "Impératif négatif: ne + verbe + pas",
            points: 15
        },
        {
            type: "multiple-choice",
            question: "Conseil à un ami: 'Prendre le bus' → impératif",
            options: ["Prends le bus!", "Prend le bus!", "Prendre le bus!", "Prenez le bus!"],
            correct: "Prends le bus!",
            explanation: "Pour 'tu', on utilise la forme sans 's' finale pour les verbes en -er, mais 'prendre' garde son 's'!",
            points: 10
        },
        {
            type: "fill-blank",
            question: "_____ (venir - vous) ici immédiatement!",
            correct: "Venez",
            explanation: "Ordre formel ou à plusieurs personnes.",
            points: 10
        },
        {
            type: "conjugation",
            verb: "avoir",
            tense: "impératif",
            correctAnswers: {
                "tu": "aie",
                "nous": "ayons",
                "vous": "ayez"
            },
            explanation: "Avoir est aussi irrégulier à l'impératif.",
            points: 15
        },
        {
            type: "fill-blank",
            question: "_____ (être - tu) patient avec ton petit frère!",
            correct: "Sois",
            explanation: "Forme irrégulière de être.",
            points: 10
        },
        {
            type: "sentence",
            instruction: "Construis un ordre au pluriel:",
            words: ["écoutez", "bien", "la", "leçon"],
            correctOrder: ["écoutez", "bien", "la", "leçon"],
            explanation: "Impératif formel avec 'vous'.",
            points: 15
        },
        {
            type: "multiple-choice",
            question: "Pour donner un conseil collectif: 'Nous partons maintenant'",
            options: ["Partons maintenant!", "Partez maintenant!", "Pars maintenant!", "Partir maintenant!"],
            correct: "Partons maintenant!",
            explanation: "L'impératif avec 'nous' exprime une suggestion collective.",
            points: 10
        },
        {
            type: "fill-blank",
            question: "_____ (réfléchir - tu) avant de parler!",
            correct: "Réfléchis",
            explanation: "Verbe du 2e groupe, garde le 's' à l'impératif.",
            points: 10
        },
        {
            type: "sentence",
            instruction: "Remets les mots dans l'ordre (conseil à des amis):",
            words: ["n'", "oubliez", "pas", "vos", "livres"],
            correctOrder: ["n'", "oubliez", "pas", "vos", "livres"],
            explanation: "Impératif négatif avec 'vous' formel.",
            points: 15
        },
        {
            type: "multiple-choice",
            question: "Ordre à un ami: 'Dire la vérité'",
            options: ["Dis la vérité!", "Dit la vérité!", "Dites la vérité!", "Dire la vérité!"],
            correct: "Dis la vérité!",
            explanation: "Dire est irrégulier, forme pour 'tu' = dis.",
            points: 10
        },
        {
            type: "fill-blank",
            question: "_____ (savoir - vous) que c'est important!",
            correct: "Sachez",
            explanation: "Savoir est irrégulier: sache, sachons, sachez.",
            points: 10
        },
        {
            type: "conjugation",
            verb: "savoir",
            tense: "impératif",
            correctAnswers: {
                "tu": "sache",
                "nous": "sachons",
                "vous": "sachez"
            },
            explanation: "Savoir a des formes irrégulières à l'impératif.",
            points: 15
        },
        {
            type: "multiple-choice",
            question: "Suggestion de groupe pour partir: 'Nous allons à la plage'",
            options: ["Va à la plage!", "Allez à la plage!", "Allons à la plage!", "Aller à la plage!"],
            correct: "Allons à la plage!",
            explanation: "Impératif avec 'nous' pour une suggestion collective.",
            points: 10
        },
        {
            type: "fill-blank",
            question: "_____ (lire - tu) ce livre, il est génial!",
            correct: "Lis",
            explanation: "Verbe du 3e groupe à l'impératif pour 'tu'.",
            points: 10
        },
        {
            type: "sentence",
            instruction: "Construis un ordre négatif pour plusieurs personnes:",
            words: ["ne", "courez", "pas", "dans", "le", "couloir"],
            correctOrder: ["ne", "courez", "pas", "dans", "le", "couloir"],
            explanation: "Impératif négatif avec 'vous'.",
            points: 15
        },
        {
            type: "multiple-choice",
            question: "Conseil urgent à ton ami: 'Venir tout de suite'",
            options: ["Vien tout de suite!", "Viens tout de suite!", "Venez tout de suite!", "Venir tout de suite!"],
            correct: "Viens tout de suite!",
            explanation: "Venir garde le 's' à l'impératif pour 'tu'.",
            points: 10
        },
        {
            type: "fill-blank",
            question: "_____ (mettre - vous) vos manteaux!",
            correct: "Mettez",
            explanation: "Verbe du 3e groupe à l'impératif.",
            points: 10
        },
        {
            type: "conjugation",
            verb: "finir",
            tense: "impératif",
            correctAnswers: {
                "tu": "finis",
                "nous": "finissons",
                "vous": "finissez"
            },
            explanation: "Verbe régulier du 2e groupe à l'impératif.",
            points: 15
        },
        {
            type: "fill-blank",
            question: "_____ (ouvrir - tu) la fenêtre, s'il te plaît!",
            correct: "Ouvre",
            explanation: "Ouvrir se conjugue comme un verbe en -er à l'impératif.",
            points: 10
        },
        {
            type: "sentence",
            instruction: "Forme un conseil collectif:",
            words: ["regardons", "ce", "film", "ensemble"],
            correctOrder: ["regardons", "ce", "film", "ensemble"],
            explanation: "Impératif avec 'nous' = suggestion de groupe.",
            points: 15
        },
        {
            type: "multiple-choice",
            question: "Interdiction formelle à des élèves: 'Ne pas copier'",
            options: ["Ne copie pas!", "Ne copiez pas!", "Ne copions pas!", "Ne pas copier!"],
            correct: "Ne copiez pas!",
            explanation: "Impératif négatif formel avec 'vous'.",
            points: 10
        },
        {
            type: "fill-blank",
            question: "_____ (prendre - nous) notre temps!",
            correct: "Prenons",
            explanation: "Suggestion collective à l'impératif.",
            points: 10
        },
        {
            type: "multiple-choice",
            question: "Conseil à ton petit frère: 'Manger tes légumes'",
            options: ["Mange tes légumes!", "Manges tes légumes!", "Mangez tes légumes!", "Manger tes légumes!"],
            correct: "Mange tes légumes!",
            explanation: "Verbes en -er perdent le 's' pour 'tu' à l'impératif.",
            points: 10
        },
        {
            type: "story",
            title: "Recette de Poutine Québécoise 🍟",
            storyParts: [
                "",
                " (prendre - vous) des frites fraîches. Ensuite, ",
                " (faire - vous) chauffer la sauce brune. ",
                " (ajouter - vous) le fromage en grains sur les frites chaudes. ",
                " (verser - vous) la sauce par-dessus. ",
                " (ne pas oublier - vous) de servir immédiatement! ",
                " (déguster - vous) pendant que c'est chaud! Pour les végétariens, ",
                " (utiliser - vous) une sauce sans viande. Bon appétit!"
            ],
            blanks: [
                { verb: "prendre", correct: "Prenez" },
                { verb: "faire", correct: "faites" },
                { verb: "ajouter", correct: "Ajoutez" },
                { verb: "verser", correct: "Versez" },
                { verb: "ne pas oublier", correct: "N'oubliez pas" },
                { verb: "déguster", correct: "Dégustez" },
                { verb: "utiliser", correct: "utilisez" }
            ],
            explanation: "Instructions à l'impératif avec 'vous' pour donner une recette.",
            points: 25
        },
        {
            type: "story",
            title: "Conseils pour Ton Premier Jour d'École 🎒",
            storyParts: [
                "",
                " (arriver - tu) à l'heure, c'est important! ",
                " (être - tu) poli avec tout le monde. ",
                " (ne pas avoir - tu) peur de poser des questions. ",
                " (prendre - tu) des notes pendant les cours. À la récréation, ",
                " (aller - tu) parler aux autres élèves. ",
                " (ne pas rester - tu) tout seul dans ton coin. Pour le dîner, ",
                " (apporter - tu) un lunch sain. Et surtout, ",
                " (être - tu) toi-même!"
            ],
            blanks: [
                { verb: "arriver", correct: "Arrive" },
                { verb: "être", correct: "Sois" },
                { verb: "ne pas avoir", correct: "N'aie pas" },
                { verb: "prendre", correct: "Prends" },
                { verb: "aller", correct: "va" },
                { verb: "ne pas rester", correct: "ne reste pas" },
                { verb: "apporter", correct: "apporte" },
                { verb: "être", correct: "sois" }
            ],
            explanation: "Conseils à l'impératif pour aider un ami le premier jour d'école.",
            points: 25
        },
        {
            type: "story",
            title: "Organisons une Sortie entre Amis! 🎉",
            storyParts: [
                "",
                " (décider - nous) d'une date qui convient à tout le monde. ",
                " (choisir - nous) un endroit cool - le parc, le cinéma ou le centre commercial. ",
                " (faire - nous) une liste des choses à apporter. ",
                " (ne pas oublier - nous) de prévenir nos parents! ",
                " (prendre - nous) des photos pour les souvenirs. ",
                " (passer - nous) du bon temps ensemble. Et ",
                " (être - nous) prudents sur le chemin!"
            ],
            blanks: [
                { verb: "décider", correct: "Décidons" },
                { verb: "choisir", correct: "Choisissons" },
                { verb: "faire", correct: "Faisons" },
                { verb: "ne pas oublier", correct: "N'oublions pas" },
                { verb: "prendre", correct: "Prenons" },
                { verb: "passer", correct: "Passons" },
                { verb: "être", correct: "soyons" }
            ],
            explanation: "Suggestions collectives avec 'nous' pour organiser une sortie.",
            points: 25
        },
        {
            type: "multiple-choice",
            question: "En cas d'urgence: '_____ (appeler - vous) le 911!'",
            options: ["Appelle le 911!", "Appelez le 911!", "Appelons le 911!", "Appeler le 911!"],
            correct: "Appelez le 911!",
            explanation: "Instruction d'urgence formelle avec 'vous'.",
            points: 10
        },
        {
            type: "fill-blank",
            question: "_____ (regarder - tu) des deux côtés avant de traverser la rue!",
            correct: "Regarde",
            explanation: "Conseil de sécurité. Verbe en -er perd le 's' pour 'tu'.",
            points: 10
        },
        {
            type: "multiple-choice",
            question: "Conseil d'entraîneur: '_____ (courir - vous) plus vite!'",
            options: ["Cours plus vite!", "Courez plus vite!", "Courons plus vite!", "Courir plus vite!"],
            correct: "Courez plus vite!",
            explanation: "Ordre sportif avec 'vous' pluriel.",
            points: 10
        },
        {
            type: "fill-blank",
            question: "_____ (ne pas oublier - tu) de faire tes devoirs ce soir!",
            correct: "N'oublie pas",
            explanation: "Impératif négatif. Verbe en -er perd le 's'.",
            points: 10
        },
        {
            type: "story",
            title: "Recette de Tarte au Sucre 🥧",
            storyParts: [
                "Pour faire une tarte au sucre québécoise, ",
                " (préchauffer - vous) le four à 350°F. ",
                " (préparer - vous) la pâte et ",
                " (mettre - vous) -la dans un moule. Dans un bol, ",
                " (mélanger - vous) la cassonade, la crème et le beurre. ",
                " (verser - vous) ce mélange sur la pâte. ",
                " (faire - vous) cuire pendant 30 minutes. ",
                " (laisser - vous) refroidir avant de servir. ",
                " (déguster - vous) avec de la crème glacée! Bon appétit!"
            ],
            blanks: [
                { verb: "préchauffer", correct: "Préchauffez" },
                { verb: "préparer", correct: "Préparez" },
                { verb: "mettre", correct: "mettez" },
                { verb: "mélanger", correct: "Mélangez" },
                { verb: "verser", correct: "Versez" },
                { verb: "faire", correct: "Faites" },
                { verb: "laisser", correct: "Laissez" },
                { verb: "déguster", correct: "Dégustez" }
            ],
            explanation: "Instructions de recette à l'impératif avec 'vous'.",
            points: 25
        }
    ];

    const exercisesWithRandomizedOptions = useMemo(() => {
        return exercises.map(exercise => {
            if (exercise.type === "multiple-choice" && exercise.options) {
                return {
                    ...exercise,
                    shuffledOptions: shuffleArray(exercise.options)
                };
            }
            return exercise;
        });
    }, []);

    const currentExercises = useMemo(() =>
        getExerciseChunk(exercisesWithRandomizedOptions, currentChunk, 10),
        [currentChunk, exercisesWithRandomizedOptions]
    );

    const totalChunks = getTotalChunks(exercisesWithRandomizedOptions.length, 10);
    const allExercisesTotalPoints = exercisesWithRandomizedOptions.reduce((sum, ex) => sum + ex.points, 0);
    const totalPoints = currentExercises.reduce((sum, ex) => sum + ex.points, 0);

    const saveScore = (finalScore: number) => {
        const existingData = localStorage.getItem("imperatif-score");
        const currentData = existingData ? JSON.parse(existingData) : { bestScore: 0, totalPoints: allExercisesTotalPoints, attempts: 0, lastAttempt: "" };

        const newData = {
            bestScore: Math.max(currentData.bestScore, finalScore),
            totalPoints: allExercisesTotalPoints,
            attempts: currentData.attempts + 1,
            lastAttempt: new Date().toISOString()
        };

        localStorage.setItem("imperatif-score", JSON.stringify(newData));
    };

    const handlePreviousChunk = () => {
        if (currentChunk > 0) {
            setCurrentChunk(currentChunk - 1);
            setCurrentQuestion(0);
            setScore(0);
            setSelectedAnswer("");
            setFillAnswer("");
            setConjugationAnswers({});
            setShowFeedback(false);
        }
    };

    const handleNextChunk = () => {
        if (currentChunk < totalChunks - 1) {
            setCurrentChunk(currentChunk + 1);
            setCurrentQuestion(0);
            setScore(0);
            setSelectedAnswer("");
            setFillAnswer("");
            setConjugationAnswers({});
            setShowFeedback(false);
        }
    };

    const handleAnswer = () => {
        const exercise = currentExercises[currentQuestion];
        let isCorrect = false;

        if (exercise.type === "multiple-choice") {
            if (!selectedAnswer) {
                toast.error("Choisis une réponse!");
                return;
            }
            isCorrect = selectedAnswer === exercise.correct;
        } else if (exercise.type === "fill-blank") {
            if (!fillAnswer.trim()) {
                toast.error("Écris une réponse!");
                return;
            }
            isCorrect = fillAnswer.toLowerCase().trim() === exercise.correct.toLowerCase();
        } else if (exercise.type === "conjugation") {
            const conjugationExercise = exercise as any;
            const requiredPronouns = Object.keys(conjugationExercise.correctAnswers);
            const allFilled = requiredPronouns.every(
                (pronoun: string) => conjugationAnswers[pronoun]?.trim()
            );
            if (!allFilled) {
                toast.error("Remplis toutes les conjugaisons!");
                return;
            }
            isCorrect = requiredPronouns.every(
                (pronoun: string) => conjugationAnswers[pronoun]?.toLowerCase().trim() === conjugationExercise.correctAnswers[pronoun].toLowerCase()
            );
        }

        setShowFeedback(true);

        if (isCorrect) {
            setScore(score + exercise.points);
            toast.success("Super Sese! 🎯", {
                description: exercise.explanation
            });
        } else {
            toast.error("Réessaie Sese! Tu vas y arriver!", {
                description: exercise.explanation
            });
        }

        setTimeout(() => {
            if (currentQuestion < currentExercises.length - 1) {
                setCurrentQuestion(currentQuestion + 1);
                setSelectedAnswer("");
                setFillAnswer("");
                setConjugationAnswers({});
                setShowFeedback(false);
            } else {
                const finalScore = isCorrect ? score + exercise.points : score;
                saveScore(finalScore);
                const chunkMessage = currentChunk < totalChunks - 1
                    ? ` (Série ${currentChunk + 1}/${totalChunks})`
                    : ` (Toutes les séries complétées!)`;
                toast.success(`Terminé! Score: ${finalScore}/${totalPoints}${chunkMessage}`);
            }
        }, 2500);
    };

    const handleSentenceComplete = (isCorrect: boolean) => {
        const exercise = currentExercises[currentQuestion];
        setShowFeedback(true);

        if (isCorrect) {
            setScore(score + exercise.points);
            toast.success(`Parfait ${userInfo?.name || ""}! 🏆`, {
                description: exercise.explanation
            });
        } else {
            toast.error(`Pas tout à fait ${userInfo?.name || ""}, continue!`, {
                description: exercise.explanation
            });
        }

        setTimeout(() => {
            if (currentQuestion < currentExercises.length - 1) {
                setCurrentQuestion(currentQuestion + 1);
                setSelectedAnswer("");
                setFillAnswer("");
                setConjugationAnswers({});
                setShowFeedback(false);
            } else {
                const finalScore = isCorrect ? score + exercise.points : score;
                saveScore(finalScore);
                const chunkMessage = currentChunk < totalChunks - 1
                    ? ` (Série ${currentChunk + 1}/${totalChunks})`
                    : ` (Toutes les séries complétées!)`;
                toast.success(`Terminé! Score final: ${finalScore}/${totalPoints}${chunkMessage}`);
            }
        }, 2500);
    };

    const progress = ((currentQuestion + 1) / currentExercises.length) * 100;

    return (
        <PageTransition className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-accent/10">
            <LevelUpModal
                isOpen={showLevelUp}
                onClose={() => {
                    setShowLevelUp(false);
                    handleNextChunk();
                }}
                level={Math.floor(score / 100) + 1}
            />
            <div className="container mx-auto px-4 py-8">
                <Link href="/">
                    <Button variant="ghost" className="mb-6">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Retour
                    </Button>
                </Link>

                <div className="max-w-4xl mx-auto">
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold mb-2 text-success">L'Impératif</h1>
                        <p className="text-lg text-muted-foreground">
                            Donne des ordres, des conseils et des instructions
                        </p>
                    </div>

                    {!showExercise ? (
                        <Card className="mb-6">
                            <CardHeader>
                                <CardTitle className="text-2xl">📚 La Leçon</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <h3 className="font-semibold text-lg mb-2">C'est quoi l'impératif?</h3>
                                    <p className="mb-2">
                                        L'impératif sert à donner des ordres, des conseils ou des instructions.
                                        On l'utilise sans sujet (pas de "tu", "nous", "vous").
                                    </p>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-lg mb-2">Les trois formes:</h3>
                                    <div className="bg-success/10 p-4 rounded-lg space-y-2">
                                        <p><strong>Tu</strong>: Mange! (sans -s pour les verbes en -er)</p>
                                        <p><strong>Nous</strong>: Mangeons! (suggestion de groupe)</p>
                                        <p><strong>Vous</strong>: Mangez! (formel ou pluriel)</p>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-lg mb-2">⚠️ Attention aux verbes en -er!</h3>
                                    <div className="space-y-2 bg-muted p-4 rounded-lg">
                                        <p>Les verbes en -er perdent le 's' final pour 'tu':</p>
                                        <p>• Tu manges → <strong>Mange!</strong> (pas "Manges!")</p>
                                        <p>• Tu parles → <strong>Parle!</strong> (pas "Parles!")</p>
                                        <p>• Tu vas → <strong>Va!</strong> (pas "Vas!")</p>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-lg mb-2">📋 Tableaux de conjugaison - Verbes irréguliers:</h3>

                                    <div className="space-y-4">
                                        <div className="bg-muted p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2 text-success">ÊTRE</h4>
                                            <div className="grid grid-cols-3 gap-2 text-sm">
                                                <div><strong>Sois!</strong> (tu)</div>
                                                <div><strong>Soyons!</strong> (nous)</div>
                                                <div><strong>Soyez!</strong> (vous)</div>
                                            </div>
                                            <p className="text-xs text-muted-foreground mt-2">Ex: Sois patient!</p>
                                        </div>

                                        <div className="bg-muted p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2 text-success">AVOIR</h4>
                                            <div className="grid grid-cols-3 gap-2 text-sm">
                                                <div><strong>Aie!</strong> (tu)</div>
                                                <div><strong>Ayons!</strong> (nous)</div>
                                                <div><strong>Ayez!</strong> (vous)</div>
                                            </div>
                                            <p className="text-xs text-muted-foreground mt-2">Ex: Aie confiance!</p>
                                        </div>

                                        <div className="bg-muted p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2 text-success">SAVOIR</h4>
                                            <div className="grid grid-cols-3 gap-2 text-sm">
                                                <div><strong>Sache!</strong> (tu)</div>
                                                <div><strong>Sachons!</strong> (nous)</div>
                                                <div><strong>Sachez!</strong> (vous)</div>
                                            </div>
                                            <p className="text-xs text-muted-foreground mt-2">Ex: Sache que je t'aide!</p>
                                        </div>

                                        <div className="bg-muted p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2 text-success">ALLER</h4>
                                            <div className="grid grid-cols-3 gap-2 text-sm">
                                                <div><strong>Va!</strong> (tu)</div>
                                                <div><strong>Allons!</strong> (nous)</div>
                                                <div><strong>Allez!</strong> (vous)</div>
                                            </div>
                                            <p className="text-xs text-muted-foreground mt-2">Ex: Va à l'école! / Allons-y!</p>
                                        </div>

                                        <div className="bg-muted p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2 text-success">FAIRE</h4>
                                            <div className="grid grid-cols-3 gap-2 text-sm">
                                                <div><strong>Fais!</strong> (tu)</div>
                                                <div><strong>Faisons!</strong> (nous)</div>
                                                <div><strong>Faites!</strong> (vous)</div>
                                            </div>
                                            <p className="text-xs text-muted-foreground mt-2">Ex: Fais attention!</p>
                                        </div>

                                        <div className="bg-muted p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2 text-success">VOULOIR</h4>
                                            <div className="grid grid-cols-3 gap-2 text-sm">
                                                <div><strong>Veuille!</strong> (tu)</div>
                                                <div>-</div>
                                                <div><strong>Veuillez!</strong> (vous)</div>
                                            </div>
                                            <p className="text-xs text-muted-foreground mt-2">Ex: Veuillez patienter (très formel)</p>
                                        </div>

                                        <div className="bg-muted p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2 text-success">PRENDRE</h4>
                                            <div className="grid grid-cols-3 gap-2 text-sm">
                                                <div><strong>Prends!</strong> (tu)</div>
                                                <div><strong>Prenons!</strong> (nous)</div>
                                                <div><strong>Prenez!</strong> (vous)</div>
                                            </div>
                                            <p className="text-xs text-muted-foreground mt-2">Ex: Prends ton temps!</p>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-lg mb-2">Forme négative:</h3>
                                    <div className="space-y-2 bg-muted p-4 rounded-lg">
                                        <p>• <strong>Ne</strong> mange <strong>pas</strong>!</p>
                                        <p>• <strong>Ne</strong> parlez <strong>pas</strong>!</p>
                                        <p>• <strong>N'</strong>oublie <strong>pas</strong>!</p>
                                        <p>• <strong>Ne</strong> sois <strong>pas</strong> triste!</p>
                                        <p>• <strong>N'</strong>ayez <strong>pas</strong> peur!</p>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-lg mb-2">Exemples pratiques:</h3>
                                    <div className="space-y-2 bg-muted p-4 rounded-lg">
                                        <p>• <strong>Fais</strong> attention! (Be careful!)</p>
                                        <p>• <strong>Allons-y</strong>! (Let's go!)</p>
                                        <p>• <strong>Écoute</strong> bien! (Listen carefully!)</p>
                                        <p>• <strong>Soyez</strong> patients! (Be patient!)</p>
                                        <p>• <strong>Prends</strong> ton temps! (Take your time!)</p>
                                        <p>• <strong>Aie</strong> confiance! (Have confidence!)</p>
                                    </div>
                                </div>

                                <Button
                                    onClick={() => setShowExercise(true)}
                                    className="w-full"
                                    size="lg"
                                >
                                    Commence les exercices! 📢
                                </Button>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="space-y-6">
                            <Card>
                                <CardHeader>
                                    <div className="flex justify-between items-center mb-4">
                                        <CardTitle>Score: {score}/{totalPoints}</CardTitle>
                                        <p className="text-sm text-muted-foreground">Exercice {currentQuestion + 1}/{exercises.length}</p>
                                    </div>
                                    <Progress value={progress} className="h-2" />
                                    <div className="flex justify-center mt-4">
                                        <IrregularVerbHint tense="imperatif" />
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-6 overflow-hidden">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={currentQuestion}
                                            initial={{ x: 50, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            exit={{ x: -50, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            {currentExercises[currentQuestion].type === "multiple-choice" && (
                                                <MultipleChoice
                                                    question={currentExercises[currentQuestion].question}
                                                    options={(currentExercises[currentQuestion] as any).shuffledOptions || currentExercises[currentQuestion].options}
                                                    selectedAnswer={selectedAnswer}
                                                    onSelect={setSelectedAnswer}
                                                    correctAnswer={currentExercises[currentQuestion].correct}
                                                    showFeedback={showFeedback}
                                                    accentColor="success"
                                                />
                                            )}

                                            {currentExercises[currentQuestion].type === "fill-blank" && (
                                                <FillInTheBlank
                                                    question={currentExercises[currentQuestion].question}
                                                    answer={fillAnswer}
                                                    onAnswerChange={setFillAnswer}
                                                    correctAnswer={(currentExercises[currentQuestion] as any).correct}
                                                    showFeedback={showFeedback}
                                                />
                                            )}

                                            {currentExercises[currentQuestion].type === "conjugation" && (
                                                <ConjugationTable
                                                    verb={(currentExercises[currentQuestion] as any).verb}
                                                    tense={(currentExercises[currentQuestion] as any).tense}
                                                    answers={conjugationAnswers}
                                                    onAnswerChange={(pronoun, value) =>
                                                        setConjugationAnswers({ ...conjugationAnswers, [pronoun]: value })
                                                    }
                                                    correctAnswers={(currentExercises[currentQuestion] as any).correctAnswers}
                                                    showFeedback={showFeedback}
                                                />
                                            )}

                                            {currentExercises[currentQuestion].type === "sentence" && (
                                                <SentenceConstruction
                                                    instruction={(currentExercises[currentQuestion] as any).instruction}
                                                    words={(currentExercises[currentQuestion] as any).words}
                                                    correctOrder={(currentExercises[currentQuestion] as any).correctOrder}
                                                    onComplete={handleSentenceComplete}
                                                    showFeedback={showFeedback}
                                                />
                                            )}

                                            {!showFeedback && currentExercises[currentQuestion].type !== "sentence" && (
                                                <Button
                                                    onClick={handleAnswer}
                                                    className="w-full"
                                                    size="lg"
                                                >
                                                    Vérifier
                                                </Button>
                                            )}

                                            {!showFeedback && currentExercises[currentQuestion].type === "sentence" && (
                                                <Button
                                                    onClick={() => {
                                                        const selectedCount = document.querySelectorAll('[variant="secondary"]').length;
                                                        if (selectedCount === 0) {
                                                            toast.error("Construis une phrase d'abord!");
                                                            return;
                                                        }
                                                        handleSentenceComplete(false);
                                                    }}
                                                    className="w-full"
                                                    size="lg"
                                                >
                                                    Vérifier
                                                </Button>
                                            )}

                                            {showFeedback && currentQuestion === currentExercises.length - 1 && (
                                                <div className="text-center space-y-4">
                                                    <p className="text-lg font-semibold">
                                                        {score >= totalPoints * 0.8 ? "Champion Sese! Tu assures! 🏆" : score >= totalPoints * 0.6 ? "Bien fait Sese! 💪" : "Continue Sese! C'est de mieux en mieux! 🎯"}
                                                    </p>
                                                    <div className="flex gap-4">
                                                        <Button
                                                            onClick={() => {
                                                                setCurrentQuestion(0);
                                                                setScore(0);
                                                                setSelectedAnswer("");
                                                                setFillAnswer("");
                                                                setConjugationAnswers({});
                                                                setShowFeedback(false);
                                                            }}
                                                            variant="outline"
                                                            className="flex-1"
                                                        >
                                                            Recommencer
                                                        </Button>
                                                        <Link href="/" className="flex-1">
                                                            <Button className="w-full">
                                                                Menu Principal
                                                            </Button>
                                                        </Link>
                                                    </div>
                                                </div>
                                            )}
                                        </motion.div>
                                    </AnimatePresence>
                                </CardContent>
                            </Card>
                        </div>
                    )}
                </div>
            </div>
        </PageTransition>
    );
};

export default Imperatif;
