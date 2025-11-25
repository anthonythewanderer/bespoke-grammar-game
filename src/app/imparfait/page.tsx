"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { MultipleChoice } from "@/components/exercises/MultipleChoice";
import { FillInTheBlank } from "@/components/exercises/FillInTheBlank";
import { MultipleFillInTheBlank } from "@/components/exercises/MultipleFillInTheBlank";
import { ConjugationTable } from "@/components/exercises/ConjugationTable";
import { SentenceConstruction } from "@/components/exercises/SentenceConstruction";
import { StoryFillIn } from "@/components/exercises/StoryFillIn";
import { IrregularVerbHint } from "@/components/IrregularVerbHint";
import { additionalImparfaitExercises } from "@/data/imparfaitExercises";
import { useUserInfo } from "@/hooks/useUserInfo";
import { useExerciseTimer } from "@/hooks/useExerciseTimer";
import { shuffleArray, getExerciseChunk, getTotalChunks } from "@/lib/exerciseUtils";
import { motion, AnimatePresence } from "framer-motion";
import PageTransition from "@/components/ui/PageTransition";
import LevelUpModal from "@/components/game/LevelUpModal";
import confetti from "canvas-confetti";

const Imparfait = () => {
    const { userInfo } = useUserInfo();
    useExerciseTimer("imparfait");
    const [showExercise, setShowExercise] = useState(false);
    const [currentChunk, setCurrentChunk] = useState(0);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState("");
    const [fillAnswer, setFillAnswer] = useState("");
    const [multipleFillAnswers, setMultipleFillAnswers] = useState<Record<number, string>>({});
    const [conjugationAnswers, setConjugationAnswers] = useState<Record<string, string>>({});
    const [storyAnswers, setStoryAnswers] = useState<Record<number, string>>({});
    const [showFeedback, setShowFeedback] = useState(false);
    const [showLevelUp, setShowLevelUp] = useState(false);

    const exercises = [
        {
            type: "multiple-choice",
            question: "Hier, je _____ (aller) au parc quand j'ai vu mon ami.",
            options: ["suis allé", "allais", "vais", "irai"],
            correct: "allais",
            explanation: "Action en cours (allais = imparfait) interrompue par une action ponctuelle (ai vu = passé composé).",
            points: 10
        },
        {
            type: "multiple-choice",
            question: "Quand j'étais jeune, je _____ (jouer) du piano pendant 5 ans.",
            options: ["jouais", "ai joué", "joue", "jouerai"],
            correct: "ai joué",
            explanation: "Période de temps définie (5 ans) = action complète = passé composé.",
            points: 10
        },
        {
            type: "fill-blank-multiple",
            question: "Il _____ (faire) beau, alors nous _____ (décider) d'aller à la plage.",
            correctAnswers: ["faisait", "avons décidé"],
            explanation: "Description de la météo = imparfait. Décision ponctuelle = passé composé.",
            points: 15
        },
        {
            type: "multiple-choice",
            question: "Tous les étés, nous _____ (aller) en camping au bord du lac.",
            options: ["sommes allés", "allions", "allons", "irons"],
            correct: "allions",
            explanation: "Habitude répétée (tous les étés) = imparfait.",
            points: 10
        },
        {
            type: "fill-blank-multiple",
            question: "Je _____ (regarder) la télé quand soudain je/j' _____ (entendre) un bruit.",
            correctAnswers: ["regardais", "ai entendu"],
            explanation: "Action en cours = imparfait. Événement soudain = passé composé.",
            points: 15
        },
        {
            type: "multiple-choice",
            question: "Samedi dernier, il _____ (pleuvoir) toute la journée.",
            options: ["pleuvait", "a plu", "pleut", "pleuvra"],
            correct: "a plu",
            explanation: "Événement spécifique à un moment précis (samedi dernier) = passé composé.",
            points: 10
        },
        {
            type: "multiple-choice",
            question: "Quand j'_____ (être) petit, je jouais au hockey tous les jours.",
            options: ["suis", "étais", "ai été", "serai"],
            correct: "étais",
            explanation: "L'imparfait décrit une situation dans le passé.",
            points: 10
        },
        {
            type: "fill-blank",
            question: "Nous _____ (aller) souvent au parc le dimanche.",
            correct: "allions",
            explanation: "Action répétée dans le passé = imparfait!",
            points: 10
        },
        {
            type: "multiple-choice",
            question: "Tu _____ (faire) tes devoirs quand je suis arrivé?",
            options: ["fais", "faisais", "as fait", "feras"],
            correct: "faisais",
            explanation: "Action en cours dans le passé.",
            points: 10
        },
        {
            type: "fill-blank",
            question: "Il _____ (manger) toujours de la pizza le vendredi.",
            correct: "mangeait",
            explanation: "Habitude dans le passé = imparfait!",
            points: 10
        },
        {
            type: "conjugation",
            verb: "avoir",
            tense: "imparfait",
            correctAnswers: {
                "je": "avais",
                "tu": "avais",
                "il/elle": "avait",
                "nous": "avions",
                "vous": "aviez",
                "ils/elles": "avaient"
            },
            explanation: "Conjugaison complète d'avoir à l'imparfait.",
            points: 15
        },
        {
            type: "sentence",
            instruction: "Construis une phrase correcte à l'imparfait:",
            words: ["petite", "j'", "étais", "quand", "adorais", "je", "les", "bonbons"],
            correctOrder: ["quand", "j'", "étais", "petite", "je", "adorais", "les", "bonbons"],
            explanation: "Construction de phrase avec l'imparfait.",
            points: 15
        },
        {
            type: "fill-blank",
            question: "Pendant que vous _____ (regarder) la télé, je faisais mes devoirs.",
            correct: "regardiez",
            explanation: "Deux actions simultanées dans le passé.",
            points: 10
        },
        {
            type: "multiple-choice",
            question: "Il _____ (faire) beau et les oiseaux chantaient.",
            options: ["fait", "faisait", "a fait", "fera"],
            correct: "faisait",
            explanation: "Description d'une scène dans le passé.",
            points: 10
        },
        {
            type: "conjugation",
            verb: "finir",
            tense: "imparfait",
            correctAnswers: {
                "je": "finissais",
                "tu": "finissais",
                "il/elle": "finissait",
                "nous": "finissions",
                "vous": "finissiez",
                "ils/elles": "finissaient"
            },
            explanation: "Verbe du 2e groupe à l'imparfait.",
            points: 15
        },
        {
            type: "sentence",
            instruction: "Remets les mots dans l'ordre:",
            words: ["nous", "tous", "jouions", "les", "au", "soirs", "soccer"],
            correctOrder: ["nous", "jouions", "au", "soccer", "tous", "les", "soirs"],
            explanation: "Habitude régulière dans le passé.",
            points: 15
        },
        {
            type: "story",
            title: "Un jour mémorable à Toronto",
            storyParts: [
                "C'",
                " (être) un samedi matin de juillet. Le soleil ",
                " (briller) et il ",
                " (faire) déjà chaud. Je/j'",
                " (décider) d'aller visiter le centre-ville. Pendant que je/j'",
                " (marcher) sur la rue Yonge, je/j'",
                " (voir) une foule de gens qui ",
                " (attendre). Je/j'",
                " (s'approcher) et je/j'",
                " (découvrir) qu'il y ",
                " (avoir) un festival de musique. Tout à coup, mon chanteur préféré ",
                " (monter) sur scène! Je/j'",
                " (être) tellement excité! Ce/c'",
                " (être) le meilleur jour de l'été!"
            ],
            blanks: [
                { verb: "être", correct: "était" },
                { verb: "briller", correct: "brillait" },
                { verb: "faire", correct: "faisait" },
                { verb: "décider", correct: "ai décidé" },
                { verb: "marcher", correct: "marchais" },
                { verb: "voir", correct: "ai vu" },
                { verb: "attendre", correct: "attendaient" },
                { verb: "s'approcher", correct: "me suis approché" },
                { verb: "découvrir", correct: "ai découvert" },
                { verb: "avoir", correct: "avait" },
                { verb: "monter", correct: "est monté" },
                { verb: "être", correct: "étais" },
                { verb: "être", correct: "était" }
            ],
            explanation: "Mélange d'imparfait (descriptions, actions en cours) et passé composé (événements spécifiques).",
            points: 25
        },
        {
            type: "story",
            title: "L'aventurière fauchée",
            storyParts: [
                "J'",
                " (avoir) vingt ans quand je/j'",
                " (décider) de tout plaquer pour changer de vie. Je/j'",
                " (quitter) mon travail, mon appartement, mes repères… Je/j'",
                " (devenir) nomade. Je n'",
                " (être) pas bien sûre de savoir pourquoi, je/j'",
                " (vouloir) juste me donner les moyens de mener la vie dont je/j'",
                " (rêver), de découvrir les merveilles de notre planète... Mais j'",
                " (être) fauchée. Changer de vie sur un coup de tête, ça fait une belle histoire à raconter, mais ça ne paye pas les voyages. Je n'y avais pas vraiment pensé, à ce problème-là. Je/j'",
                " (réunir) donc ma cellule de crise habituelle – mon ordinateur et mon chat Mimou – et nous ",
                " (convenir) de faire de l'autostop. Nous ",
                " (aller) trouver où dormir via Couchsurfing, récupérer la nourriture prête à être jetée sur les marchés et même apprendre à pêcher. Sauf Mimou, parce qu'elle est en peluche."
            ],
            blanks: [
                { verb: "avoir", correct: "avais" },
                { verb: "décider", correct: "ai décidé" },
                { verb: "quitter", correct: "ai quitté" },
                { verb: "devenir", correct: "suis devenue" },
                { verb: "être", correct: "étais" },
                { verb: "vouloir", correct: "voulais" },
                { verb: "rêver", correct: "rêvais" },
                { verb: "être", correct: "étais" },
                { verb: "réunir", correct: "ai réuni" },
                { verb: "convenir", correct: "avons convenu" },
                { verb: "aller", correct: "allions" }
            ],
            explanation: "Cette histoire mélange imparfait (description, habitudes) et passé composé (actions ponctuelles).",
            points: 25
        },
        {
            type: "story",
            title: "Mon enfance au Québec",
            storyParts: [
                "Quand j'",
                " (être) petit, j'",
                " (habiter) dans une petite ville près de Montréal. Mes parents ",
                " (travailler) beaucoup, mais le weekend nous ",
                " (aller) toujours au parc. Mon frère et moi ",
                " (jouer) au hockey sur la glace pendant que ma sœur ",
                " (faire) du patin artistique. En hiver, il ",
                " (faire) très froid et il ",
                " (neiger) presque tous les jours. Nous ",
                " (adorer) ça! Après, nous ",
                " (rentrer) à la maison et maman nous ",
                " (préparer) du chocolat chaud. C'",
                " (être) le bon temps!"
            ],
            blanks: [
                { verb: "être", correct: "étais" },
                { verb: "habiter", correct: "habitais" },
                { verb: "travailler", correct: "travaillaient" },
                { verb: "aller", correct: "allions" },
                { verb: "jouer", correct: "jouions" },
                { verb: "faire", correct: "faisait" },
                { verb: "faire", correct: "faisait" },
                { verb: "neiger", correct: "neigeait" },
                { verb: "adorer", correct: "adorions" },
                { verb: "rentrer", correct: "rentrions" },
                { verb: "préparer", correct: "préparait" },
                { verb: "être", correct: "était" }
            ],
            explanation: "Tous les verbes sont à l'imparfait car ils décrivent des habitudes et des situations répétées dans le passé.",
            points: 25
        },
        ...additionalImparfaitExercises
    ];

    // Randomize multiple choice options
    const exercisesWithRandomizedOptions = useMemo(() => {
        return exercises.map(exercise => {
            if (exercise.type === "multiple-choice" && exercise.options) {
                return {
                    ...exercise,
                    shuffledOptions: shuffleArray([...exercise.options])
                };
            }
            return exercise;
        });
    }, []);

    // Get current chunk of exercises
    const totalChunks = getTotalChunks(exercisesWithRandomizedOptions.length);
    const currentExercises = getExerciseChunk(exercisesWithRandomizedOptions, currentChunk);

    const totalPoints = currentExercises.reduce((sum, ex) => sum + ex.points, 0);
    const allExercisesTotalPoints = exercisesWithRandomizedOptions.reduce((sum, ex) => sum + ex.points, 0);

    const saveScore = (finalScore: number) => {
        const existingData = localStorage.getItem("imparfait-score");
        const currentData = existingData ? JSON.parse(existingData) : { bestScore: 0, totalPoints: allExercisesTotalPoints, attempts: 0, lastAttempt: "" };

        const newData = {
            bestScore: Math.max(currentData.bestScore, finalScore),
            totalPoints: allExercisesTotalPoints,
            attempts: currentData.attempts + 1,
            lastAttempt: new Date().toISOString()
        };

        localStorage.setItem("imparfait-score", JSON.stringify(newData));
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
            const allFilled = exercise.correctAnswers.every(
                (_: string, index: number) => multipleFillAnswers[index]?.trim()
            );
            if (!allFilled) {
                toast.error("Remplis tous les blancs!");
                return;
            }
            isCorrect = exercise.correctAnswers.every(
                (correct: string, index: number) => multipleFillAnswers[index]?.toLowerCase().trim() === correct.toLowerCase().trim()
            );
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
        } else if (exercise.type === "story") {
            const allFilled = exercise.blanks.every(
                (_: any, index: number) => storyAnswers[index]?.trim()
            );
            if (!allFilled) {
                toast.error("Remplis tous les blancs!");
                return;
            }
            isCorrect = exercise.blanks.every(
                (blank: { correct: string }, index: number) => storyAnswers[index]?.toLowerCase().trim() === blank.correct.toLowerCase().trim()
            );
        } else if (exercise.type === "sentence") {
            return; // Handled by component
        }

        setShowFeedback(true);

        if (isCorrect) {
            setScore(score + exercise.points);
            toast.success(`Excellent ${userInfo?.name || ""}! 🎉`, {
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
                setMultipleFillAnswers({});
                setConjugationAnswers({});
                setStoryAnswers({});
                setShowFeedback(false);
            } else {
                const finalScore = isCorrect ? score + exercise.points : score;
                saveScore(finalScore);
                if (finalScore / totalPoints > 0.8) {
                    setShowLevelUp(true);
                    confetti({
                        particleCount: 100,
                        spread: 70,
                        origin: { y: 0.6 }
                    });
                } else {
                    toast.success(`Série terminée! Score: ${finalScore}/${totalPoints}`);
                }
            }
        }, 2500);
    };

    const handleSentenceComplete = (isCorrect: boolean) => {
        const exercise = currentExercises[currentQuestion];
        setShowFeedback(true);

        if (isCorrect) {
            setScore(score + exercise.points);
            toast.success(`Parfait ${userInfo?.name || ""}! 🎉`, {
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
                if (finalScore / totalPoints > 0.8) {
                    setShowLevelUp(true);
                    confetti({
                        particleCount: 100,
                        spread: 70,
                        origin: { y: 0.6 }
                    });
                } else {
                    toast.success(`Série terminée! Score: ${finalScore}/${totalPoints}`);
                }
            }
        }, 2500);
    };

    const progress = ((currentQuestion + 1) / currentExercises.length) * 100;

    const handleNextChunk = () => {
        if (currentChunk < totalChunks - 1) {
            setCurrentChunk(currentChunk + 1);
            setCurrentQuestion(0);
            setScore(0);
            setShowFeedback(false);
            setSelectedAnswer("");
            setFillAnswer("");
            setMultipleFillAnswers({});
            setConjugationAnswers({});
            setStoryAnswers({});
            toast.success("Nouvelle série d'exercices! 🎯");
        }
    };

    const handlePreviousChunk = () => {
        if (currentChunk > 0) {
            setCurrentChunk(currentChunk - 1);
            setCurrentQuestion(0);
            setScore(0);
            setShowFeedback(false);
            setSelectedAnswer("");
            setFillAnswer("");
            setMultipleFillAnswers({});
            setConjugationAnswers({});
            setStoryAnswers({});
        }
    };

    return (
        <PageTransition className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-primary/10">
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
                        <h1 className="text-4xl font-bold mb-2 text-primary">L'Imparfait</h1>
                        <p className="text-lg text-muted-foreground">
                            Le temps du passé pour les descriptions et les habitudes
                        </p>
                    </div>

                    {!showExercise ? (
                        <Card className="mb-6">
                            <CardHeader>
                                <CardTitle className="text-2xl">📚 La Leçon</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <h3 className="font-semibold text-lg mb-2">Quand utiliser l'imparfait?</h3>
                                    <ul className="space-y-2 list-disc list-inside">
                                        <li>Pour décrire une situation dans le passé</li>
                                        <li>Pour parler d'habitudes passées</li>
                                        <li>Pour une action en cours dans le passé</li>
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-lg mb-2">⚖️ Imparfait vs Passé Composé:</h3>

                                    <div className="space-y-3">
                                        <div className="bg-primary/10 p-4 rounded-lg border-2 border-primary/30">
                                            <h4 className="font-semibold mb-2 text-primary">✓ Utilise l'IMPARFAIT pour:</h4>
                                            <div className="space-y-2 text-sm">
                                                <div>
                                                    <p className="font-semibold">1. Descriptions dans le passé:</p>
                                                    <p className="text-muted-foreground">• Il <strong>faisait</strong> beau. / Elle <strong>était</strong> grande.</p>
                                                </div>
                                                <div>
                                                    <p className="font-semibold">2. Habitudes répétées:</p>
                                                    <p className="text-muted-foreground">• Tous les jours, je <strong>jouais</strong> au soccer.</p>
                                                    <p className="text-muted-foreground">• Chaque été, nous <strong>allions</strong> à la plage.</p>
                                                </div>
                                                <div>
                                                    <p className="font-semibold">3. Actions en cours (pas terminées):</p>
                                                    <p className="text-muted-foreground">• Je <strong>dormais</strong> quand tu as appelé.</p>
                                                    <p className="text-muted-foreground">• Pendant que tu <strong>regardais</strong> la télé...</p>
                                                </div>
                                                <div>
                                                    <p className="font-semibold">4. États d'esprit et émotions:</p>
                                                    <p className="text-muted-foreground">• J'<strong>avais</strong> peur. / Il <strong>voulait</strong> partir.</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="bg-destructive/10 p-4 rounded-lg border-2 border-destructive/30">
                                            <h4 className="font-semibold mb-2 text-destructive">✗ Utilise le PASSÉ COMPOSÉ pour:</h4>
                                            <div className="space-y-2 text-sm">
                                                <div>
                                                    <p className="font-semibold">1. Actions ponctuelles terminées:</p>
                                                    <p className="text-muted-foreground">• J'<strong>ai mangé</strong> une pizza hier.</p>
                                                    <p className="text-muted-foreground">• Il <strong>est allé</strong> au cinéma samedi.</p>
                                                </div>
                                                <div>
                                                    <p className="font-semibold">2. Événements spécifiques:</p>
                                                    <p className="text-muted-foreground">• Je <strong>suis tombé</strong> en descendant l'escalier.</p>
                                                    <p className="text-muted-foreground">• Nous <strong>avons gagné</strong> le match.</p>
                                                </div>
                                                <div>
                                                    <p className="font-semibold">3. Série d'actions complètes:</p>
                                                    <p className="text-muted-foreground">• Je <strong>me suis levé</strong>, j'<strong>ai mangé</strong>, puis je <strong>suis parti</strong>.</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="bg-muted p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2">🔑 Mots-clés qui t'aident à choisir:</h4>
                                            <div className="grid md:grid-cols-2 gap-4 text-sm">
                                                <div>
                                                    <p className="font-semibold text-primary">IMPARFAIT:</p>
                                                    <p className="text-muted-foreground">• tous les jours, chaque jour</p>
                                                    <p className="text-muted-foreground">• toujours, souvent, d'habitude</p>
                                                    <p className="text-muted-foreground">• pendant que, tandis que</p>
                                                    <p className="text-muted-foreground">• quand (+ description)</p>
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-destructive">PASSÉ COMPOSÉ:</p>
                                                    <p className="text-muted-foreground">• hier, la semaine dernière</p>
                                                    <p className="text-muted-foreground">• soudain, tout à coup</p>
                                                    <p className="text-muted-foreground">• un jour, une fois</p>
                                                    <p className="text-muted-foreground">• puis, ensuite, après</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="bg-accent/10 p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2">💡 Exemples combinés (les deux ensemble):</h4>
                                            <div className="space-y-2 text-sm">
                                                <p>• Quand j'<strong className="text-primary">étais</strong> (imparfait) jeune, j'<strong className="text-destructive">ai visité</strong> (passé composé) Paris.</p>
                                                <p>• Il <strong className="text-primary">faisait</strong> (imparfait) beau quand nous <strong className="text-destructive">sommes arrivés</strong> (passé composé).</p>
                                                <p>• Je <strong className="text-primary">dormais</strong> (imparfait) quand tu <strong className="text-destructive">as appelé</strong> (passé composé).</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-lg mb-2">Formation:</h3>
                                    <p className="mb-2">Prends le verbe à "nous" au présent, enlève -ons, ajoute:</p>
                                    <div className="bg-primary/10 p-4 rounded-lg">
                                        <p><strong>je</strong> → -ais</p>
                                        <p><strong>tu</strong> → -ais</p>
                                        <p><strong>il/elle</strong> → -ait</p>
                                        <p><strong>nous</strong> → -ions</p>
                                        <p><strong>vous</strong> → -iez</p>
                                        <p><strong>ils/elles</strong> → -aient</p>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-lg mb-2">📋 Tableaux de conjugaison - Verbes irréguliers:</h3>

                                    <div className="space-y-4">
                                        <div className="bg-muted p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2 text-primary">ÊTRE</h4>
                                            <div className="grid grid-cols-2 gap-2 text-sm">
                                                <div>j'<strong>étais</strong></div>
                                                <div>nous <strong>étions</strong></div>
                                                <div>tu <strong>étais</strong></div>
                                                <div>vous <strong>étiez</strong></div>
                                                <div>il/elle <strong>était</strong></div>
                                                <div>ils/elles <strong>étaient</strong></div>
                                            </div>
                                        </div>

                                        <div className="bg-muted p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2 text-primary">AVOIR</h4>
                                            <div className="grid grid-cols-2 gap-2 text-sm">
                                                <div>j'<strong>avais</strong></div>
                                                <div>nous <strong>avions</strong></div>
                                                <div>tu <strong>avais</strong></div>
                                                <div>vous <strong>aviez</strong></div>
                                                <div>il/elle <strong>avait</strong></div>
                                                <div>ils/elles <strong>avaient</strong></div>
                                            </div>
                                        </div>

                                        <div className="bg-muted p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2 text-primary">FAIRE</h4>
                                            <div className="grid grid-cols-2 gap-2 text-sm">
                                                <div>je <strong>faisais</strong></div>
                                                <div>nous <strong>faisions</strong></div>
                                                <div>tu <strong>faisais</strong></div>
                                                <div>vous <strong>faisiez</strong></div>
                                                <div>il/elle <strong>faisait</strong></div>
                                                <div>ils/elles <strong>faisaient</strong></div>
                                            </div>
                                        </div>

                                        <div className="bg-muted p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2 text-primary">ALLER</h4>
                                            <div className="grid grid-cols-2 gap-2 text-sm">
                                                <div>j'<strong>allais</strong></div>
                                                <div>nous <strong>allions</strong></div>
                                                <div>tu <strong>allais</strong></div>
                                                <div>vous <strong>alliez</strong></div>
                                                <div>il/elle <strong>allait</strong></div>
                                                <div>ils/elles <strong>allaient</strong></div>
                                            </div>
                                        </div>

                                        <div className="bg-muted p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2 text-primary">VOULOIR</h4>
                                            <div className="grid grid-cols-2 gap-2 text-sm">
                                                <div>je <strong>voulais</strong></div>
                                                <div>nous <strong>voulions</strong></div>
                                                <div>tu <strong>voulais</strong></div>
                                                <div>vous <strong>vouliez</strong></div>
                                                <div>il/elle <strong>voulait</strong></div>
                                                <div>ils/elles <strong>voulaient</strong></div>
                                            </div>
                                        </div>

                                        <div className="bg-muted p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2 text-primary">POUVOIR</h4>
                                            <div className="grid grid-cols-2 gap-2 text-sm">
                                                <div>je <strong>pouvais</strong></div>
                                                <div>nous <strong>pouvions</strong></div>
                                                <div>tu <strong>pouvais</strong></div>
                                                <div>vous <strong>pouviez</strong></div>
                                                <div>il/elle <strong>pouvait</strong></div>
                                                <div>ils/elles <strong>pouvaient</strong></div>
                                            </div>
                                        </div>

                                        <div className="bg-muted p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2 text-primary">SAVOIR</h4>
                                            <div className="grid grid-cols-2 gap-2 text-sm">
                                                <div>je <strong>savais</strong></div>
                                                <div>nous <strong>savions</strong></div>
                                                <div>tu <strong>savais</strong></div>
                                                <div>vous <strong>saviez</strong></div>
                                                <div>il/elle <strong>savait</strong></div>
                                                <div>ils/elles <strong>savaient</strong></div>
                                            </div>
                                        </div>

                                        <div className="bg-muted p-4 rounded-lg">
                                            <h4 className="font-semibold mb-2 text-primary">PRENDRE</h4>
                                            <div className="grid grid-cols-2 gap-2 text-sm">
                                                <div>je <strong>prenais</strong></div>
                                                <div>nous <strong>prenions</strong></div>
                                                <div>tu <strong>prenais</strong></div>
                                                <div>vous <strong>preniez</strong></div>
                                                <div>il/elle <strong>prenait</strong></div>
                                                <div>ils/elles <strong>prenaient</strong></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-lg mb-2">Exemples en contexte:</h3>
                                    <div className="space-y-2 bg-muted p-4 rounded-lg">
                                        <p>• Quand j'<strong>étais</strong> jeune, je <strong>jouais</strong> au soccer.</p>
                                        <p>• Il <strong>faisait</strong> beau et les oiseaux <strong>chantaient</strong>.</p>
                                        <p>• Nous <strong>allions</strong> à l'école tous les jours.</p>
                                        <p>• Tu <strong>voulais</strong> devenir médecin quand tu <strong>avais</strong> dix ans.</p>
                                        <p>• Ils <strong>prenaient</strong> toujours le bus pour aller au travail.</p>
                                    </div>
                                </div>

                                <Button
                                    onClick={() => setShowExercise(true)}
                                    className="w-full"
                                    size="lg"
                                >
                                    Commencer les exercices! 💪
                                </Button>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="space-y-6">
                            {/* Chunk Navigation */}
                            <div className="flex items-center justify-between bg-card p-4 rounded-lg border">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={handlePreviousChunk}
                                    disabled={currentChunk === 0}
                                    className="gap-2"
                                >
                                    <ChevronLeft className="h-4 w-4" />
                                    Série Précédente
                                </Button>
                                <div className="text-sm font-semibold">
                                    Série {currentChunk + 1} / {totalChunks}
                                </div>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={handleNextChunk}
                                    disabled={currentChunk === totalChunks - 1}
                                    className="gap-2"
                                >
                                    Série Suivante
                                    <ChevronRight className="h-4 w-4" />
                                </Button>
                            </div>

                            <Card>
                                <CardHeader>
                                    <div className="flex justify-between items-center mb-4">
                                        <CardTitle>Score: {score}/{totalPoints}</CardTitle>
                                        <CardDescription>Exercice {currentQuestion + 1}/{currentExercises.length}</CardDescription>
                                    </div>
                                    <Progress value={progress} className="h-2" />
                                    <div className="flex justify-center mt-4">
                                        <IrregularVerbHint tense="imparfait" />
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
                                                    accentColor="primary"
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

                                            {currentExercises[currentQuestion].type === "fill-blank-multiple" && (
                                                <MultipleFillInTheBlank
                                                    question={currentExercises[currentQuestion].question}
                                                    answers={multipleFillAnswers}
                                                    onAnswerChange={(index, value) =>
                                                        setMultipleFillAnswers({ ...multipleFillAnswers, [index]: value })
                                                    }
                                                    correctAnswers={currentExercises[currentQuestion].correctAnswers}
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

                                            {currentExercises[currentQuestion].type === "story" && (
                                                <StoryFillIn
                                                    title={currentExercises[currentQuestion].title}
                                                    storyParts={currentExercises[currentQuestion].storyParts}
                                                    blanks={currentExercises[currentQuestion].blanks}
                                                    answers={storyAnswers}
                                                    onAnswerChange={(index, value) =>
                                                        setStoryAnswers({ ...storyAnswers, [index]: value })
                                                    }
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
                                                        {score >= totalPoints * 0.8 ? "Fantastique Sese! Tu es une pro! 🌟" : score >= totalPoints * 0.6 ? "Bravo Sese! Continue comme ça! 👏" : "Courage Sese! Tu progresses! 📚"}
                                                    </p>
                                                    <div className="flex gap-4">
                                                        <Button
                                                            onClick={() => {
                                                                setCurrentQuestion(0);
                                                                setScore(0);
                                                                setSelectedAnswer("");
                                                                setFillAnswer("");
                                                                setMultipleFillAnswers({});
                                                                setConjugationAnswers({});
                                                                setStoryAnswers({});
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

export default Imparfait;
