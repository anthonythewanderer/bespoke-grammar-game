"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { MultipleChoice } from "@/components/exercises/MultipleChoice";
import { FillInTheBlank } from "@/components/exercises/FillInTheBlank";
import { MultipleFillInTheBlank } from "@/components/exercises/MultipleFillInTheBlank";
import { ConjugationTable } from "@/components/exercises/ConjugationTable";
import { SentenceConstruction } from "@/components/exercises/SentenceConstruction";
import { StoryFillIn } from "@/components/exercises/StoryFillIn";
import { IrregularVerbHint } from "@/components/IrregularVerbHint";
import { additionalPasseComposeExercises } from "@/data/passeComposeExercises";
import { useUserInfo } from "@/hooks/useUserInfo";
import { useExerciseTimer } from "@/hooks/useExerciseTimer";
import { shuffleArray, getExerciseChunk, getTotalChunks } from "@/lib/exerciseUtils";
import { motion, AnimatePresence } from "framer-motion";
import PageTransition from "@/components/ui/PageTransition";
import LevelUpModal from "@/components/game/LevelUpModal";
import confetti from "canvas-confetti";

const PasseCompose = () => {
    const { userInfo } = useUserInfo();
    useExerciseTimer("passe-compose");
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

    const exercises = [
        {
            type: "multiple-choice",
            question: "Hier, je _____ (aller) au cinéma avec mes amis.",
            options: ["allais", "suis allé", "vais", "irai"],
            correct: "suis allé",
            explanation: "Action ponctuelle et terminée = passé composé. 'Aller' utilise être comme auxiliaire.",
            points: 10
        },
        {
            type: "multiple-choice",
            question: "Nous _____ (manger) de la poutine au restaurant samedi dernier.",
            options: ["mangions", "avons mangé", "mangeons", "mangerons"],
            correct: "avons mangé",
            explanation: "Action complète à un moment précis = passé composé avec avoir.",
            points: 10
        },
        {
            type: "fill-blank",
            question: "Tu _____ (finir) tes devoirs avant le dîner?",
            correct: "as fini",
            explanation: "Action terminée = passé composé. Auxiliaire avoir + participe passé.",
            points: 10
        },
        {
            type: "multiple-choice",
            question: "Elle _____ (partir) en voyage la semaine dernière.",
            options: ["partait", "est partie", "part", "partira"],
            correct: "est partie",
            explanation: "Action ponctuelle terminée. 'Partir' fait partie de DR & MRS VANDERTRAMP et utilise être!",
            points: 10
        },
        {
            type: "fill-blank-multiple",
            question: "Nous _____ (arriver) à l'école et nous _____ (commencer) le cours.",
            correctAnswers: ["sommes arrivés", "avons commencé"],
            explanation: "Arriver utilise être (VANDERTRAMP), commencer utilise avoir.",
            points: 15
        },
        {
            type: "conjugation",
            verb: "avoir",
            tense: "passé composé",
            correctAnswers: {
                "je": "ai eu",
                "tu": "as eu",
                "il/elle": "a eu",
                "nous": "avons eu",
                "vous": "avez eu",
                "ils/elles": "ont eu"
            },
            explanation: "Avoir au passé composé. Auxiliaire avoir + participe passé 'eu'.",
            points: 15
        },
        {
            type: "multiple-choice",
            question: "Ils _____ (venir) chez moi hier soir.",
            options: ["venaient", "sont venus", "viennent", "viendront"],
            correct: "sont venus",
            explanation: "Venir fait partie de DR & MRS VANDERTRAMP = utilise être!",
            points: 10
        },
        {
            type: "fill-blank",
            question: "Ma sœur _____ (naître) en 2005.",
            correct: "est née",
            explanation: "Naître = VANDERTRAMP, utilise être. N'oublie pas l'accord avec le sujet féminin!",
            points: 10
        },
        {
            type: "conjugation",
            verb: "aller",
            tense: "passé composé",
            correctAnswers: {
                "je": "suis allé(e)",
                "tu": "es allé(e)",
                "il/elle": "est allé(e)",
                "nous": "sommes allé(e)s",
                "vous": "êtes allé(e)(s)",
                "ils/elles": "sont allé(e)s"
            },
            explanation: "Aller utilise être. Attention aux accords du participe passé!",
            points: 15
        },
        {
            type: "sentence",
            instruction: "Construis une phrase correcte au passé composé:",
            words: ["hier", "je", "suis", "allé", "au", "parc", "avec", "mes", "amis"],
            correctOrder: ["hier", "je", "suis", "allé", "au", "parc", "avec", "mes", "amis"],
            explanation: "Phrase au passé composé avec être.",
            points: 15
        },
        {
            type: "story",
            title: "Une journée à Toronto",
            storyParts: [
                "Samedi dernier, je/j'",
                " (se réveiller) tôt. Je/j'",
                " (prendre) mon petit-déjeuner rapidement et je/j'",
                " (partir) pour le centre-ville. Je/j'",
                " (arriver) à Union Station vers 9h. D'abord, je/j'",
                " (visiter) la Tour CN. Ensuite, je/j'",
                " (marcher) jusqu'au bord du lac Ontario. L'après-midi, je/j'",
                " (aller) au Eaton Centre et je/j'",
                " (acheter) des vêtements. Finalement, je/j'",
                " (rentrer) à la maison fatigué mais heureux. Je/j'",
                " (passer) une journée incroyable!"
            ],
            blanks: [
                { verb: "se réveiller", correct: "me suis réveillé" },
                { verb: "prendre", correct: "ai pris" },
                { verb: "partir", correct: "suis parti" },
                { verb: "arriver", correct: "suis arrivé" },
                { verb: "visiter", correct: "ai visité" },
                { verb: "marcher", correct: "ai marché" },
                { verb: "aller", correct: "suis allé" },
                { verb: "acheter", correct: "ai acheté" },
                { verb: "rentrer", correct: "suis rentré" },
                { verb: "passer", correct: "ai passé" }
            ],
            explanation: "Série d'actions terminées = passé composé. Attention aux verbes VANDERTRAMP!",
            points: 25
        },
        ...additionalPasseComposeExercises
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
        const existingData = localStorage.getItem("passe-compose-score");
        const currentData = existingData ? JSON.parse(existingData) : { bestScore: 0, totalPoints: allExercisesTotalPoints, attempts: 0, lastAttempt: "" };

        const newData = {
            bestScore: Math.max(currentData.bestScore, finalScore),
            totalPoints: allExercisesTotalPoints,
            attempts: currentData.attempts + 1,
            lastAttempt: new Date().toISOString()
        };

        localStorage.setItem("passe-compose-score", JSON.stringify(newData));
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
            return;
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
                const chunkMessage = currentChunk < totalChunks - 1
                    ? ` (Série ${currentChunk + 1}/${totalChunks})`
                    : ` (Toutes les séries complétées!)`;
                toast.success(`Terminé! Score final: ${finalScore}/${totalPoints}${chunkMessage}`);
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
                        <h1 className="text-4xl font-bold mb-2 text-accent">Le Passé Composé</h1>
                        <p className="text-lg text-muted-foreground">
                            Le temps du passé pour les actions terminées
                        </p>
                    </div>

                    {!showExercise ? (
                        <Card className="mb-6">
                            <CardHeader>
                                <CardTitle className="text-2xl">📚 La Leçon</CardTitle>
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
                                        <div>
                                            <h3 className="font-semibold text-lg mb-2">Quand utiliser le passé composé?</h3>
                                            <ul className="space-y-2 list-disc list-inside">
                                                <li>Pour parler d'une action terminée dans le passé</li>
                                                <li>Pour un événement ponctuel (qui s'est passé une fois)</li>
                                                <li>Pour une action qui a une durée limitée et précise</li>
                                            </ul>
                                        </div>

                                        <div>
                                            <h3 className="font-semibold text-lg mb-2">🔨 Comment former le passé composé?</h3>
                                            <div className="bg-accent/10 p-4 rounded-lg border-2 border-accent/30">
                                                <p className="font-semibold mb-2">Formule: <span className="text-accent">AUXILIAIRE (avoir/être) + PARTICIPE PASSÉ</span></p>
                                                <div className="space-y-2 text-sm">
                                                    <p><strong>Exemple avec AVOIR:</strong> J'ai mangé, tu as fini, il a vendu</p>
                                                    <p><strong>Exemple avec ÊTRE:</strong> Je suis allé(e), tu es venu(e), elle est partie</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="font-semibold text-lg mb-2">🚂 DR & MRS VANDERTRAMP</h3>
                                            <div className="bg-accent/10 p-4 rounded-lg border-2 border-accent/30">
                                                <p className="mb-3 font-semibold">Ces verbes utilisent ÊTRE comme auxiliaire (et non avoir):</p>
                                                <div className="grid grid-cols-2 gap-3 text-sm">
                                                    <div>
                                                        <p><strong className="text-accent">D</strong>evenir - je suis devenu(e)</p>
                                                        <p><strong className="text-accent">R</strong>evenir - je suis revenu(e)</p>
                                                        <p><strong className="text-accent">M</strong>onter - je suis monté(e)</p>
                                                        <p><strong className="text-accent">R</strong>ester - je suis resté(e)</p>
                                                        <p><strong className="text-accent">S</strong>ortir - je suis sorti(e)</p>
                                                        <p><strong className="text-accent">V</strong>enir - je suis venu(e)</p>
                                                        <p><strong className="text-accent">A</strong>ller - je suis allé(e)</p>
                                                        <p><strong className="text-accent">N</strong>aître - je suis né(e)</p>
                                                    </div>
                                                    <div>
                                                        <p><strong className="text-accent">D</strong>escendre - je suis descendu(e)</p>
                                                        <p><strong className="text-accent">E</strong>ntrer - je suis entré(e)</p>
                                                        <p><strong className="text-accent">R</strong>entrer - je suis rentré(e)</p>
                                                        <p><strong className="text-accent">T</strong>omber - je suis tombé(e)</p>
                                                        <p><strong className="text-accent">R</strong>etourner - je suis retourné(e)</p>
                                                        <p><strong className="text-accent">A</strong>rriver - je suis arrivé(e)</p>
                                                        <p><strong className="text-accent">M</strong>ourir - je suis mort(e)</p>
                                                        <p><strong className="text-accent">P</strong>artir - je suis parti(e)</p>
                                                    </div>
                                                </div>
                                                <p className="mt-3 text-sm font-semibold text-accent">⚠️ Important: Avec être, le participe passé s'accorde avec le sujet!</p>
                                                <p className="text-sm">Elle est allée (féminin + e) / Ils sont allés (masculin pluriel + s)</p>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="font-semibold text-lg mb-2">📝 Formation du participe passé:</h3>
                                            <div className="space-y-2 text-sm">
                                                <p><strong>Verbes en -ER:</strong> -é (parler → parlé, manger → mangé)</p>
                                                <p><strong>Verbes en -IR:</strong> -i (finir → fini, choisir → choisi)</p>
                                                <p><strong>Verbes en -RE:</strong> -u (vendre → vendu, attendre → attendu)</p>
                                                <p><strong>Irréguliers:</strong> avoir → eu, être → été, faire → fait, voir → vu, prendre → pris, mettre → mis</p>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="font-semibold text-lg mb-2">💡 Exemples:</h3>
                                            <div className="space-y-2 text-sm bg-muted/50 p-4 rounded-lg">
                                                <p>✓ Hier, <strong>j'ai mangé</strong> une poutine (action terminée)</p>
                                                <p>✓ Samedi, <strong>nous sommes allés</strong> au cinéma (verbe VANDERTRAMP)</p>
                                                <p>✓ Elle <strong>est née</strong> en 2005 (verbe VANDERTRAMP + accord féminin)</p>
                                                <p>✓ Ils <strong>ont joué</strong> au hockey pendant 2 heures (durée précise)</p>
                                            </div>
                                        </div>

                                        <Button
                                            onClick={() => setShowExercise(true)}
                                            size="lg"
                                            className="w-full"
                                        >
                                            Commencer les Exercices 🚀
                                        </Button>
                                    </motion.div>
                                </AnimatePresence>
                            </CardContent>
                        </Card>
                    ) : (
                        <>
                            <div className="mb-6">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-sm font-medium">
                                        Question {currentQuestion + 1} sur {exercises.length}
                                    </span>
                                    <span className="text-sm font-medium">
                                        Score: {score}/{totalPoints}
                                    </span>
                                </div>
                                <Progress value={progress} className="h-2" />
                            </div>

                            <Card>
                                <CardHeader>
                                    <CardDescription>
                                        {exercises[currentQuestion].points} points
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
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

                                    {exercises[currentQuestion].type === "fill-blank" && (
                                        <FillInTheBlank
                                            question={exercises[currentQuestion].question}
                                            answer={fillAnswer}
                                            onAnswerChange={setFillAnswer}
                                            correctAnswer={exercises[currentQuestion].correct}
                                            showFeedback={showFeedback}
                                        />
                                    )}

                                    {exercises[currentQuestion].type === "fill-blank-multiple" && (
                                        <MultipleFillInTheBlank
                                            question={exercises[currentQuestion].question}
                                            answers={multipleFillAnswers}
                                            onAnswerChange={(index, value) =>
                                                setMultipleFillAnswers(prev => ({ ...prev, [index]: value }))
                                            }
                                            correctAnswers={exercises[currentQuestion].correctAnswers}
                                            showFeedback={showFeedback}
                                        />
                                    )}

                                    {exercises[currentQuestion].type === "conjugation" && (
                                        <>
                                            <ConjugationTable
                                                verb={exercises[currentQuestion].verb}
                                                tense={exercises[currentQuestion].tense}
                                                answers={conjugationAnswers}
                                                onAnswerChange={(pronoun, value) =>
                                                    setConjugationAnswers(prev => ({ ...prev, [pronoun]: value }))
                                                }
                                                correctAnswers={exercises[currentQuestion].correctAnswers}
                                                showFeedback={showFeedback}
                                            />
                                            <IrregularVerbHint tense="passé composé" />
                                        </>
                                    )}

                                    {exercises[currentQuestion].type === "story" && (
                                        <StoryFillIn
                                            title={exercises[currentQuestion].title}
                                            storyParts={exercises[currentQuestion].storyParts}
                                            blanks={exercises[currentQuestion].blanks}
                                            answers={storyAnswers}
                                            onAnswerChange={(index, value) =>
                                                setStoryAnswers(prev => ({ ...prev, [index]: value }))
                                            }
                                            showFeedback={showFeedback}
                                        />
                                    )}

                                    {exercises[currentQuestion].type === "sentence" && (
                                        <SentenceConstruction
                                            instruction={exercises[currentQuestion].instruction}
                                            words={exercises[currentQuestion].words}
                                            correctOrder={exercises[currentQuestion].correctOrder}
                                            onComplete={handleSentenceComplete}
                                            showFeedback={showFeedback}
                                        />
                                    )}

                                    {!showFeedback && exercises[currentQuestion].type !== "sentence" && (
                                        <Button
                                            onClick={handleAnswer}
                                            className="w-full mt-6"
                                            size="lg"
                                        >
                                            Vérifier
                                        </Button>
                                    )}
                                </CardContent>
                            </Card>

                            {currentQuestion === exercises.length - 1 && showFeedback && (
                                <div className="mt-6 text-center">
                                    <Link href="/summary">
                                        <Button size="lg" variant="outline">
                                            Voir le Résumé Final 📊
                                        </Button>
                                    </Link>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </PageTransition>
    );
};

export default PasseCompose;
