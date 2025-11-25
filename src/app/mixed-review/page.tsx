"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { MultipleChoice } from "@/components/exercises/MultipleChoice";
import { FillInTheBlank } from "@/components/exercises/FillInTheBlank";
import { ConjugationTable } from "@/components/exercises/ConjugationTable";
import { SentenceConstruction } from "@/components/exercises/SentenceConstruction";
import { MultipleFillInTheBlank } from "@/components/exercises/MultipleFillInTheBlank";
import { StoryFillIn } from "@/components/exercises/StoryFillIn";
import { IrregularVerbHint } from "@/components/IrregularVerbHint";
import { useUserInfo } from "@/hooks/useUserInfo";
import { useExerciseTimer } from "@/hooks/useExerciseTimer";
import { shuffleArray, getExerciseChunk, getTotalChunks } from "@/lib/exerciseUtils";
import { motion, AnimatePresence } from "framer-motion";
import PageTransition from "@/components/ui/PageTransition";
import LevelUpModal from "@/components/game/LevelUpModal";
import confetti from "canvas-confetti";
import { additionalImparfaitExercises } from "@/data/imparfaitExercises";
import { additionalSubjonctifExercises } from "@/data/subjonctifExercises";
import { additionalPasseComposeExercises } from "@/data/passeComposeExercises";
import bespokeLogo from "@/assets/bespoke-logo.png";

const MixedReview = () => {
    const { userInfo } = useUserInfo();
    useExerciseTimer("mixed-review");
    const [showExercise, setShowExercise] = useState(false);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [currentChunk, setCurrentChunk] = useState(0);
    const [score, setScore] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState("");
    const [fillAnswer, setFillAnswer] = useState("");
    const [multipleFillAnswers, setMultipleFillAnswers] = useState<Record<number, string>>({});
    const [conjugationAnswers, setConjugationAnswers] = useState<Record<string, string>>({});
    const [storyAnswers, setStoryAnswers] = useState<Record<number, string>>({});
    const [showFeedback, setShowFeedback] = useState(false);
    const [showLevelUp, setShowLevelUp] = useState(false);

    // Imperatif exercises (inline from Imperatif.tsx)
    const imperatifExercises = [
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
            type: "sentence",
            instruction: "Forme une phrase à l'impératif négatif:",
            words: ["ne", "parle", "pas", "en", "classe"],
            correctOrder: ["ne", "parle", "pas", "en", "classe"],
            explanation: "Impératif négatif: ne + verbe + pas",
            points: 15
        }
    ];

    // Combine all exercises with tense labels
    const allExercises = useMemo(() => {
        const imparfait = additionalImparfaitExercises.map(ex => ({ ...ex, tense: "imparfait" }));
        const subjonctif = additionalSubjonctifExercises.map(ex => ({ ...ex, tense: "subjonctif" }));
        const imperatif = imperatifExercises.map(ex => ({ ...ex, tense: "imperatif" }));
        const passeCompose = additionalPasseComposeExercises.map(ex => ({ ...ex, tense: "passe-compose" }));

        return shuffleArray([...imparfait, ...subjonctif, ...imperatif, ...passeCompose]);
    }, []);

    const exercisesWithRandomizedOptions = useMemo(() => {
        return allExercises.map(exercise => {
            if (exercise.type === "multiple-choice" && exercise.options) {
                return {
                    ...exercise,
                    shuffledOptions: shuffleArray(exercise.options)
                };
            }
            return exercise;
        });
    }, [allExercises]);

    const currentExercises = useMemo(() =>
        getExerciseChunk(exercisesWithRandomizedOptions, currentChunk, 10),
        [currentChunk, exercisesWithRandomizedOptions]
    );

    const totalChunks = getTotalChunks(exercisesWithRandomizedOptions.length, 10);
    const allExercisesTotalPoints = exercisesWithRandomizedOptions.reduce((sum, ex) => sum + ex.points, 0);
    const totalPoints = currentExercises.reduce((sum, ex) => sum + ex.points, 0);

    const getTenseColor = (tense: string) => {
        switch (tense) {
            case "imparfait": return "text-primary";
            case "subjonctif": return "text-accent";
            case "imperatif": return "text-success";
            case "passe-compose": return "text-accent";
            default: return "text-foreground";
        }
    };

    const getTenseName = (tense: string) => {
        switch (tense) {
            case "imparfait": return "Imparfait";
            case "subjonctif": return "Subjonctif";
            case "imperatif": return "Impératif";
            case "passe-compose": return "Passé Composé";
            default: return "";
        }
    };

    const saveScore = (finalScore: number) => {
        const existingData = localStorage.getItem("mixed-review-score");
        const currentData = existingData ? JSON.parse(existingData) : { bestScore: 0, totalPoints: allExercisesTotalPoints, attempts: 0, lastAttempt: "" };

        const newData = {
            bestScore: Math.max(currentData.bestScore, finalScore),
            totalPoints: allExercisesTotalPoints,
            attempts: currentData.attempts + 1,
            lastAttempt: new Date().toISOString()
        };

        localStorage.setItem("mixed-review-score", JSON.stringify(newData));
    };

    const handlePreviousChunk = () => {
        if (currentChunk > 0) {
            setCurrentChunk(currentChunk - 1);
            setCurrentQuestion(0);
            setScore(0);
            setSelectedAnswer("");
            setFillAnswer("");
            setMultipleFillAnswers({});
            setConjugationAnswers({});
            setStoryAnswers({});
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
            setMultipleFillAnswers({});
            setConjugationAnswers({});
            setStoryAnswers({});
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
        } else if (exercise.type === "fill-blank-multiple") {
            const allFilled = exercise.correctAnswers.every((_: string, idx: number) => multipleFillAnswers[idx]?.trim());
            if (!allFilled) {
                toast.error("Remplis tous les blancs!");
                return;
            }
            isCorrect = exercise.correctAnswers.every(
                (correct: string, idx: number) => multipleFillAnswers[idx]?.toLowerCase().trim() === correct.toLowerCase()
            );
        } else if (exercise.type === "conjugation") {
            const requiredPronouns = Object.keys(exercise.correctAnswers);
            const allFilled = requiredPronouns.every(
                pronoun => conjugationAnswers[pronoun]?.trim()
            );
            if (!allFilled) {
                toast.error("Remplis toutes les conjugaisons!");
                return;
            }
            isCorrect = requiredPronouns.every(
                pronoun => conjugationAnswers[pronoun]?.toLowerCase().trim() === exercise.correctAnswers[pronoun].toLowerCase()
            );
        } else if (exercise.type === "story") {
            const allFilled = exercise.blanks.every((_: any, idx: number) => storyAnswers[idx]?.trim());
            if (!allFilled) {
                toast.error("Remplis tous les blancs de l'histoire!");
                return;
            }
            isCorrect = exercise.blanks.every(
                (blank: any, idx: number) => storyAnswers[idx]?.toLowerCase().trim() === blank.correct.toLowerCase()
            );
        }

        setShowFeedback(true);

        if (isCorrect) {
            setScore(score + exercise.points);
            toast.success(`Excellent ${userInfo?.name || ""}! 🎯`, {
                description: exercise.explanation
            });
        } else {
            toast.error(`Continue ${userInfo?.name || ""}, tu vas y arriver!`, {
                description: exercise.explanation
            });
        }

        setTimeout(() => {
            if (currentQuestion < currentExercises.length - 1) {
                setCurrentQuestion(currentQuestion + 1);
                setSelectedAnswer("");
                setFillAnswer("");
                setMultipleFillAnswers({});
                setConjugationAnswers({});
                setStoryAnswers({});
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
                setMultipleFillAnswers({});
                setConjugationAnswers({});
                setStoryAnswers({});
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

    if (!showExercise) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/5">
                <div className="container mx-auto px-4 py-12">
                    <div className="flex items-center justify-between mb-6">
                        <Link href="/">
                            <Button variant="ghost">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Retour
                            </Button>
                        </Link>
                        <Image src={bespokeLogo} alt="Bespoke Learning" className="h-8 w-auto" />
                    </div>

                    <Card className="max-w-3xl mx-auto border-2 border-primary/20">
                        <CardHeader>
                            <CardTitle className="text-4xl text-center bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                                Révision Mixte 🌈
                            </CardTitle>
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
                                    <div className="prose prose-lg max-w-none">
                                        <p className="text-center text-muted-foreground">
                                            Prêt{userInfo?.gender === "feminine" ? "e" : ""} pour un défi complet, {userInfo?.name}?
                                            Cette révision combine tous les temps que tu as appris!
                                        </p>

                                        <div className="bg-card rounded-lg p-6 space-y-4 border-2">
                                            <h3 className="text-xl font-semibold text-center">Ce que tu vas pratiquer:</h3>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-3 h-3 rounded-full bg-primary"></div>
                                                    <span className="text-primary font-semibold">Imparfait</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <div className="w-3 h-3 rounded-full bg-secondary"></div>
                                                    <span className="text-secondary font-semibold">Subjonctif</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <div className="w-3 h-3 rounded-full bg-accent"></div>
                                                    <span className="text-accent font-semibold">Impératif</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <div className="w-3 h-3 rounded-full bg-success"></div>
                                                    <span className="text-success font-semibold">Passé Composé</span>
                                                </div>
                                            </div>
                                            <p className="text-sm text-muted-foreground text-center pt-4">
                                                Les questions sont mélangées et randomisées pour tester toutes tes connaissances!
                                            </p>
                                            <p className="text-sm text-muted-foreground text-center">
                                                Total: {exercisesWithRandomizedOptions.length} exercices répartis en {totalChunks} séries de 10
                                            </p>
                                        </div>
                                    </div>

                                    <Button
                                        onClick={() => setShowExercise(true)}
                                        size="lg"
                                        className="w-full text-lg"
                                    >
                                        Commencer la Révision Mixte 🚀
                                    </Button>
                                </motion.div>
                            </AnimatePresence>
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }

    const exercise = currentExercises[currentQuestion];
    const progress = ((currentQuestion + 1) / currentExercises.length) * 100;

    return (
        <PageTransition className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/5">
            <LevelUpModal
                isOpen={showLevelUp}
                onClose={() => {
                    setShowLevelUp(false);
                    handleNextChunk();
                }}
                level={Math.floor(score / 100) + 1}
            />
            <div className="container mx-auto px-4 py-12">
                <div className="flex justify-between items-center mb-6">
                    <Link href="/">
                        <Button variant="ghost">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Retour
                        </Button>
                    </Link>
                    <Image src={bespokeLogo} alt="Bespoke Learning" className="h-8 w-auto mx-auto" />
                    <div className="flex gap-2 items-center">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handlePreviousChunk}
                            disabled={currentChunk === 0}
                        >
                            <ChevronLeft className="h-4 w-4" />
                            Série Précédente
                        </Button>
                        <span className="text-sm text-muted-foreground px-2">
                            Série {currentChunk + 1}/{totalChunks}
                        </span>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleNextChunk}
                            disabled={currentChunk === totalChunks - 1}
                        >
                            Série Suivante
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                    </div>
                </div>

                <Card className="max-w-3xl mx-auto">
                    <CardHeader>
                        <div className="flex justify-between items-center mb-2">
                            <CardTitle className="text-2xl">
                                Révision Mixte - Question {currentQuestion + 1}/{currentExercises.length}
                            </CardTitle>
                            <div className="text-right">
                                <div className={`text-sm font-semibold ${getTenseColor(exercise.tense)}`}>
                                    {getTenseName(exercise.tense)}
                                </div>
                                <div className="text-sm text-muted-foreground">Score: {score}/{totalPoints}</div>
                            </div>
                        </div>
                        <Progress value={progress} className="h-2" />
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {exercise.type === "multiple-choice" && (
                            <MultipleChoice
                                question={exercise.question}
                                options={(exercise as any).shuffledOptions || exercise.options}
                                selectedAnswer={selectedAnswer}
                                onSelect={setSelectedAnswer}
                                correctAnswer={exercise.correct}
                                showFeedback={showFeedback}
                            />
                        )}

                        {exercise.type === "fill-blank" && (
                            <FillInTheBlank
                                question={exercise.question}
                                answer={fillAnswer}
                                onAnswerChange={setFillAnswer}
                                correctAnswer={exercise.correct}
                                showFeedback={showFeedback}
                            />
                        )}

                        {exercise.type === "fill-blank-multiple" && (
                            <MultipleFillInTheBlank
                                question={exercise.question}
                                answers={multipleFillAnswers}
                                onAnswerChange={(index, value) => setMultipleFillAnswers({ ...multipleFillAnswers, [index]: value })}
                                correctAnswers={exercise.correctAnswers}
                                showFeedback={showFeedback}
                            />
                        )}

                        {exercise.type === "conjugation" && (
                            <ConjugationTable
                                verb={exercise.verb}
                                tense={exercise.tense}
                                answers={conjugationAnswers}
                                onAnswerChange={(pronoun, value) => setConjugationAnswers({ ...conjugationAnswers, [pronoun]: value })}
                                correctAnswers={exercise.correctAnswers}
                                showFeedback={showFeedback}
                            />
                        )}

                        {exercise.type === "sentence" && (
                            <SentenceConstruction
                                instruction={exercise.instruction}
                                words={exercise.words}
                                correctOrder={exercise.correctOrder}
                                onComplete={handleSentenceComplete}
                                showFeedback={showFeedback}
                            />
                        )}

                        {exercise.type === "story" && (
                            <StoryFillIn
                                title={exercise.title}
                                storyParts={exercise.storyParts}
                                blanks={exercise.blanks}
                                answers={storyAnswers}
                                onAnswerChange={(index, value) => setStoryAnswers({ ...storyAnswers, [index]: value })}
                                showFeedback={showFeedback}
                            />
                        )}

                        {exercise.type !== "sentence" && (
                            <Button onClick={handleAnswer} className="w-full" size="lg" disabled={showFeedback}>
                                Vérifier
                            </Button>
                        )}

                        <IrregularVerbHint tense={exercise.tense} />
                    </CardContent>
                </Card>
            </div>
        </PageTransition>
    );
};

export default MixedReview;
