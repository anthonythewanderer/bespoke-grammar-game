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
import { additionalSubjonctifExercises } from "@/data/subjonctifExercises";
import { useUserInfo } from "@/hooks/useUserInfo";
import { useExerciseTimer } from "@/hooks/useExerciseTimer";
import { shuffleArray, getExerciseChunk, getTotalChunks } from "@/lib/exerciseUtils";
import { motion, AnimatePresence } from "framer-motion";
import PageTransition from "@/components/ui/PageTransition";
import LevelUpModal from "@/components/game/LevelUpModal";
import confetti from "canvas-confetti";

const Subjonctif = () => {
    const { userInfo } = useUserInfo();
    useExerciseTimer("subjonctif");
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
            question: "Il faut que tu _____ tes devoirs.",
            options: ["fais", "fasses", "feras", "as fait"],
            correct: "fasses",
            explanation: "Après 'il faut que', on utilise toujours le subjonctif!",
            points: 10
        },
        {
            type: "fill-blank",
            question: "Je veux que nous _____ (travailler) ensemble.",
            correct: "travaillions",
            explanation: "Les verbes de volonté déclenchent le subjonctif.",
            points: 10
        },
        {
            type: "multiple-choice",
            question: "C'est dommage qu'il _____ malade.",
            options: ["est", "soit", "sera", "a été"],
            correct: "soit",
            explanation: "Les expressions d'émotion utilisent le subjonctif!",
            points: 10
        },
        {
            type: "conjugation",
            verb: "être",
            tense: "subjonctif",
            correctAnswers: {
                "je": "sois",
                "tu": "sois",
                "il/elle": "soit",
                "nous": "soyons",
                "vous": "soyez",
                "ils/elles": "soient"
            },
            explanation: "Le verbe être est irrégulier au subjonctif.",
            points: 15
        },
        {
            type: "fill-blank",
            question: "J'ai peur que vous ne _____ (comprendre) pas.",
            correct: "compreniez",
            explanation: "La peur est une émotion → subjonctif!",
            points: 10
        },
        {
            type: "sentence",
            instruction: "Construis une phrase au subjonctif:",
            words: ["que", "il", "faut", "tu", "viennes", "à", "la", "fête"],
            correctOrder: ["il", "faut", "que", "tu", "viennes", "à", "la", "fête"],
            explanation: "Construction avec 'il faut que'.",
            points: 15
        },
        {
            type: "multiple-choice",
            question: "Il est possible qu'ils _____ en retard.",
            options: ["sont", "soient", "seront", "étaient"],
            correct: "soient",
            explanation: "L'incertitude demande le subjonctif.",
            points: 10
        },
        {
            type: "conjugation",
            verb: "avoir",
            tense: "subjonctif",
            correctAnswers: {
                "je": "aie",
                "tu": "aies",
                "il/elle": "ait",
                "nous": "ayons",
                "vous": "ayez",
                "ils/elles": "aient"
            },
            explanation: "Le verbe avoir est aussi irrégulier.",
            points: 15
        },
        {
            type: "fill-blank",
            question: "Je doute qu'elle _____ (dire) la vérité.",
            correct: "dise",
            explanation: "Le doute nécessite le subjonctif.",
            points: 10
        },
        {
            type: "sentence",
            instruction: "Remets dans l'ordre:",
            words: ["suis", "je", "content", "que", "soyez", "vous", "là"],
            correctOrder: ["je", "suis", "content", "que", "vous", "soyez", "là"],
            explanation: "Expression d'émotion + subjonctif.",
            points: 15
        },
        ...additionalSubjonctifExercises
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
        const existingData = localStorage.getItem("subjonctif-score");
        const currentData = existingData ? JSON.parse(existingData) : { bestScore: 0, totalPoints: allExercisesTotalPoints, attempts: 0, lastAttempt: "" };

        const newData = {
            bestScore: Math.max(currentData.bestScore, finalScore),
            totalPoints: allExercisesTotalPoints,
            attempts: currentData.attempts + 1,
            lastAttempt: new Date().toISOString()
        };

        localStorage.setItem("subjonctif-score", JSON.stringify(newData));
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
            const allFilled = Object.keys(exercise.correctAnswers).every(
                pronoun => conjugationAnswers[pronoun]?.trim()
            );
            if (!allFilled) {
                toast.error("Remplis toutes les conjugaisons!");
                return;
            }
            isCorrect = Object.keys(exercise.correctAnswers).every(
                pronoun => conjugationAnswers[pronoun]?.toLowerCase().trim() === exercise.correctAnswers[pronoun].toLowerCase()
            );
        }

        setShowFeedback(true);

        if (isCorrect) {
            setScore(score + exercise.points);
            toast.success(`Parfait ${userInfo?.name || ""}! 🎉`, {
                description: exercise.explanation
            });
        } else {
            toast.error(`Essaie encore ${userInfo?.name || ""}, tu peux le faire!`, {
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
                toast.success(`Fini! Score: ${finalScore}/${totalPoints}${chunkMessage}`);
            }
        }, 2500);
    };

    const handleSentenceComplete = (isCorrect: boolean) => {
        const exercise = currentExercises[currentQuestion];
        setShowFeedback(true);

        if (isCorrect) {
            setScore(score + exercise.points);
            toast.success(`Excellent ${userInfo?.name || ""}! 🌟`, {
                description: exercise.explanation
            });
        } else {
            toast.error(`Pas tout à fait ${userInfo?.name || ""}, réessaie!`, {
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
                toast.success(`Fini! Score final: ${finalScore}/${totalPoints}${chunkMessage}`);
            }
        }, 2500);
    };

    const progress = ((currentQuestion + 1) / currentExercises.length) * 100;

    return (
        <PageTransition className="min-h-screen bg-gradient-to-br from-background via-secondary/5 to-secondary/10">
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
                        <h1 className="text-4xl font-bold mb-2 text-accent">Le Subjonctif</h1>
                        <p className="text-lg text-muted-foreground">
                            Le mode de l'émotion, du doute et de la nécessité
                        </p>
                    </div>

                    {!showExercise ? (
                        <Card className="mb-6">
                            <CardHeader>
                                <CardTitle className="text-2xl">📚 La Leçon</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <h3 className="font-semibold text-lg mb-2">Quand utiliser le subjonctif?</h3>
                                    <ul className="space-y-2 list-disc list-inside">
                                        <li>Après "il faut que", "il est important que"</li>
                                        <li>Avec les émotions (content, triste, peur, surpris...)</li>
                                        <li>Pour exprimer le doute ou l'incertitude</li>
                                        <li>Après certains verbes (vouloir, désirer, souhaiter...)</li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-lg mb-2">📝 Verbes et expressions qui demandent le subjonctif:</h3>

                                    <div className="space-y-3">
                                        <div className="bg-accent/10 p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2">Verbes de VOLONTÉ:</h4>
                                            <p className="text-sm">vouloir que, désirer que, souhaiter que, demander que, exiger que, préférer que, aimer que</p>
                                            <p className="text-xs text-muted-foreground mt-1">Ex: Je <strong>veux que</strong> tu <strong>viennes</strong>.</p>
                                        </div>

                                        <div className="bg-accent/10 p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2">Verbes d'ÉMOTION:</h4>
                                            <p className="text-sm">être content que, être triste que, être surpris que, avoir peur que, regretter que, craindre que</p>
                                            <p className="text-xs text-muted-foreground mt-1">Ex: Je suis <strong>content que</strong> tu <strong>sois</strong> là.</p>
                                        </div>

                                        <div className="bg-accent/10 p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2">Verbes de DOUTE:</h4>
                                            <p className="text-sm">douter que, ne pas penser que, ne pas croire que, ne pas être sûr que</p>
                                            <p className="text-xs text-muted-foreground mt-1">Ex: Je <strong>doute qu'</strong>il <strong>puisse</strong> venir.</p>
                                        </div>

                                        <div className="bg-accent/10 p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2">Expressions IMPERSONNELLES:</h4>
                                            <p className="text-sm">il faut que, il est nécessaire que, il est important que, il est possible que, il est dommage que, il vaut mieux que, il suffit que</p>
                                            <p className="text-xs text-muted-foreground mt-1">Ex: <strong>Il faut que</strong> tu <strong>fasses</strong> attention.</p>
                                        </div>

                                        <div className="bg-accent/10 p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2">Conjonctions avec SUBJONCTIF:</h4>
                                            <p className="text-sm">bien que, quoique, avant que, pour que, afin que, à moins que, sans que, jusqu'à ce que</p>
                                            <p className="text-xs text-muted-foreground mt-1">Ex: Je t'appelle <strong>avant que</strong> tu <strong>partes</strong>.</p>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-lg mb-2">Formation:</h3>
                                    <p className="mb-2">Base: 3e personne du pluriel au présent (sans -ent) + terminaisons:</p>
                                    <div className="bg-accent/10 p-4 rounded-lg">
                                        <p><strong>je</strong> → -e</p>
                                        <p><strong>tu</strong> → -es</p>
                                        <p><strong>il/elle</strong> → -e</p>
                                        <p><strong>nous</strong> → -ions</p>
                                        <p><strong>vous</strong> → -iez</p>
                                        <p><strong>ils/elles</strong> → -ent</p>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-lg mb-2">📋 Tableaux de conjugaison - Verbes irréguliers:</h3>

                                    <div className="space-y-4">
                                        <div className="bg-muted p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2 text-accent">ÊTRE</h4>
                                            <div className="grid grid-cols-2 gap-2 text-sm">
                                                <div>que je <strong>sois</strong></div>
                                                <div>que nous <strong>soyons</strong></div>
                                                <div>que tu <strong>sois</strong></div>
                                                <div>que vous <strong>soyez</strong></div>
                                                <div>qu'il/elle <strong>soit</strong></div>
                                                <div>qu'ils/elles <strong>soient</strong></div>
                                            </div>
                                        </div>

                                        <div className="bg-muted p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2 text-accent">AVOIR</h4>
                                            <div className="grid grid-cols-2 gap-2 text-sm">
                                                <div>que j'<strong>aie</strong></div>
                                                <div>que nous <strong>ayons</strong></div>
                                                <div>que tu <strong>aies</strong></div>
                                                <div>que vous <strong>ayez</strong></div>
                                                <div>qu'il/elle <strong>ait</strong></div>
                                                <div>qu'ils/elles <strong>aient</strong></div>
                                            </div>
                                        </div>

                                        <div className="bg-muted p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2 text-accent">FAIRE</h4>
                                            <div className="grid grid-cols-2 gap-2 text-sm">
                                                <div>que je <strong>fasse</strong></div>
                                                <div>que nous <strong>fassions</strong></div>
                                                <div>que tu <strong>fasses</strong></div>
                                                <div>que vous <strong>fassiez</strong></div>
                                                <div>qu'il/elle <strong>fasse</strong></div>
                                                <div>qu'ils/elles <strong>fassent</strong></div>
                                            </div>
                                        </div>

                                        <div className="bg-muted p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2 text-accent">ALLER</h4>
                                            <div className="grid grid-cols-2 gap-2 text-sm">
                                                <div>que j'<strong>aille</strong></div>
                                                <div>que nous <strong>allions</strong></div>
                                                <div>que tu <strong>ailles</strong></div>
                                                <div>que vous <strong>alliez</strong></div>
                                                <div>qu'il/elle <strong>aille</strong></div>
                                                <div>qu'ils/elles <strong>aillent</strong></div>
                                            </div>
                                        </div>

                                        <div className="bg-muted p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2 text-accent">VOULOIR</h4>
                                            <div className="grid grid-cols-2 gap-2 text-sm">
                                                <div>que je <strong>veuille</strong></div>
                                                <div>que nous <strong>voulions</strong></div>
                                                <div>que tu <strong>veuilles</strong></div>
                                                <div>que vous <strong>vouliez</strong></div>
                                                <div>qu'il/elle <strong>veuille</strong></div>
                                                <div>qu'ils/elles <strong>veuillent</strong></div>
                                            </div>
                                        </div>

                                        <div className="bg-muted p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2 text-accent">POUVOIR</h4>
                                            <div className="grid grid-cols-2 gap-2 text-sm">
                                                <div>que je <strong>puisse</strong></div>
                                                <div>que nous <strong>puissions</strong></div>
                                                <div>que tu <strong>puisses</strong></div>
                                                <div>que vous <strong>puissiez</strong></div>
                                                <div>qu'il/elle <strong>puisse</strong></div>
                                                <div>qu'ils/elles <strong>puissent</strong></div>
                                            </div>
                                        </div>

                                        <div className="bg-muted p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2 text-accent">SAVOIR</h4>
                                            <div className="grid grid-cols-2 gap-2 text-sm">
                                                <div>que je <strong>sache</strong></div>
                                                <div>que nous <strong>sachions</strong></div>
                                                <div>que tu <strong>saches</strong></div>
                                                <div>que vous <strong>sachiez</strong></div>
                                                <div>qu'il/elle <strong>sache</strong></div>
                                                <div>qu'ils/elles <strong>sachent</strong></div>
                                            </div>
                                        </div>

                                        <div className="bg-muted p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2 text-accent">PRENDRE</h4>
                                            <div className="grid grid-cols-2 gap-2 text-sm">
                                                <div>que je <strong>prenne</strong></div>
                                                <div>que nous <strong>prenions</strong></div>
                                                <div>que tu <strong>prennes</strong></div>
                                                <div>que vous <strong>preniez</strong></div>
                                                <div>qu'il/elle <strong>prenne</strong></div>
                                                <div>qu'ils/elles <strong>prennent</strong></div>
                                            </div>
                                        </div>

                                        <div className="bg-muted p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2 text-accent">VENIR</h4>
                                            <div className="grid grid-cols-2 gap-2 text-sm">
                                                <div>que je <strong>vienne</strong></div>
                                                <div>que nous <strong>venions</strong></div>
                                                <div>que tu <strong>viennes</strong></div>
                                                <div>que vous <strong>veniez</strong></div>
                                                <div>qu'il/elle <strong>vienne</strong></div>
                                                <div>qu'ils/elles <strong>viennent</strong></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-lg mb-2">Exemples en contexte:</h3>
                                    <div className="space-y-2 bg-muted p-4 rounded-lg">
                                        <p>• Il faut que tu <strong>viennes</strong> à la fête.</p>
                                        <p>• Je suis content que vous <strong>soyez</strong> là.</p>
                                        <p>• Elle doute qu'il <strong>puisse</strong> gagner.</p>
                                        <p>• Je veux que nous <strong>fassions</strong> équipe.</p>
                                        <p>• Il est important que tu <strong>saches</strong> la vérité.</p>
                                    </div>
                                </div>

                                <Button
                                    onClick={() => setShowExercise(true)}
                                    className="w-full"
                                    size="lg"
                                >
                                    Faire les exercices! 🧠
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
                                        <IrregularVerbHint tense="subjonctif" />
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
                                                    accentColor="accent"
                                                />
                                            )}

                                            {currentExercises[currentQuestion].type === "fill-blank" && (
                                                <FillInTheBlank
                                                    question={currentExercises[currentQuestion].question}
                                                    answer={fillAnswer}
                                                    onAnswerChange={setFillAnswer}
                                                    correctAnswer={currentExercises[currentQuestion].correct}
                                                    showFeedback={showFeedback}
                                                />
                                            )}

                                            {currentExercises[currentQuestion].type === "conjugation" && (
                                                <ConjugationTable
                                                    verb={currentExercises[currentQuestion].verb}
                                                    tense={currentExercises[currentQuestion].tense}
                                                    answers={conjugationAnswers}
                                                    onAnswerChange={(pronoun, value) =>
                                                        setConjugationAnswers({ ...conjugationAnswers, [pronoun]: value })
                                                    }
                                                    correctAnswers={currentExercises[currentQuestion].correctAnswers}
                                                    showFeedback={showFeedback}
                                                />
                                            )}

                                            {currentExercises[currentQuestion].type === "sentence" && (
                                                <SentenceConstruction
                                                    instruction={currentExercises[currentQuestion].instruction}
                                                    words={currentExercises[currentQuestion].words}
                                                    correctOrder={currentExercises[currentQuestion].correctOrder}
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
                                                        {score >= totalPoints * 0.8 ? "Incroyable Sese! Tu es une star! 🌟" : score >= totalPoints * 0.6 ? "Bien joué Sese! 👏" : "Pratique encore Sese! Tu progresses! 📚"}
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

export default Subjonctif;
