import { useState } from "react";
import { Link } from "react-router-dom";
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

const Imperatif = () => {
  const [showExercise, setShowExercise] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [fillAnswer, setFillAnswer] = useState("");
  const [conjugationAnswers, setConjugationAnswers] = useState<Record<string, string>>({});
  const [showFeedback, setShowFeedback] = useState(false);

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
      question: "_____ attention en classe! (faire - tu)",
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
      type: "fill-blank",
      question: "_____ au cinéma! (aller - nous)",
      correct: "Allons",
      explanation: "Suggestion de groupe = 'nous' à l'impératif.",
      points: 10
    },
    {
      type: "sentence",
      instruction: "Forme une phrase à l'impératif:",
      words: ["ne", "parle", "pas", "en", "classe"],
      correctOrder: ["ne", "parle", "pas", "en", "classe"],
      explanation: "Impératif négatif: ne + verbe + pas",
      points: 15
    },
    {
      type: "multiple-choice",
      question: "Transforme: 'Tu manges ta pizza' → impératif",
      options: ["Mange ta pizza!", "Manges ta pizza!", "Manger ta pizza!", "Mangeant ta pizza!"],
      correct: "Mange ta pizza!",
      explanation: "Les verbes en -er perdent le 's' pour 'tu'!",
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
      explanation: "Avoir est aussi irrégulier.",
      points: 15
    },
    {
      type: "fill-blank",
      question: "_____ patient! (être - tu)",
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
    }
  ];

  const totalPoints = exercises.reduce((sum, ex) => sum + ex.points, 0);

  const saveScore = (finalScore: number) => {
    const existingData = localStorage.getItem("imperatif-score");
    const currentData = existingData ? JSON.parse(existingData) : { bestScore: 0, totalPoints, attempts: 0, lastAttempt: "" };
    
    const newData = {
      bestScore: Math.max(currentData.bestScore, finalScore),
      totalPoints,
      attempts: currentData.attempts + 1,
      lastAttempt: new Date().toISOString()
    };
    
    localStorage.setItem("imperatif-score", JSON.stringify(newData));
  };

  const handleAnswer = () => {
    const exercise = exercises[currentQuestion];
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
      if (currentQuestion < exercises.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer("");
        setFillAnswer("");
        setConjugationAnswers({});
        setShowFeedback(false);
      } else {
        const finalScore = isCorrect ? score + exercise.points : score;
        saveScore(finalScore);
        toast.success(`Terminé! Score: ${finalScore}/${totalPoints}`);
      }
    }, 2500);
  };

  const handleSentenceComplete = (isCorrect: boolean) => {
    const exercise = exercises[currentQuestion];
    setShowFeedback(true);

    if (isCorrect) {
      setScore(score + exercise.points);
      toast.success("Parfait Sese! 🏆", {
        description: exercise.explanation
      });
    } else {
      toast.error("Pas tout à fait Sese, continue!", {
        description: exercise.explanation
      });
    }

    setTimeout(() => {
      if (currentQuestion < exercises.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer("");
        setFillAnswer("");
        setConjugationAnswers({});
        setShowFeedback(false);
      } else {
        const finalScore = isCorrect ? score + exercise.points : score;
        saveScore(finalScore);
        toast.success(`Terminé! Score final: ${finalScore}/${totalPoints}`);
      }
    }, 2500);
  };

  const progress = ((currentQuestion + 1) / exercises.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-success/5 to-success/10">
      <div className="container mx-auto px-4 py-8">
        <Link to="/">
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
                <CardContent className="space-y-6">
                  {exercises[currentQuestion].type === "multiple-choice" && (
                    <MultipleChoice
                      question={exercises[currentQuestion].question}
                      options={exercises[currentQuestion].options}
                      selectedAnswer={selectedAnswer}
                      onSelect={setSelectedAnswer}
                      correctAnswer={exercises[currentQuestion].correct}
                      showFeedback={showFeedback}
                      accentColor="success"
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

                  {exercises[currentQuestion].type === "conjugation" && (
                    <ConjugationTable
                      verb={exercises[currentQuestion].verb}
                      tense={exercises[currentQuestion].tense}
                      answers={conjugationAnswers}
                      onAnswerChange={(pronoun, value) => 
                        setConjugationAnswers({...conjugationAnswers, [pronoun]: value})
                      }
                      correctAnswers={exercises[currentQuestion].correctAnswers}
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
                      className="w-full"
                      size="lg"
                    >
                      Vérifier
                    </Button>
                  )}

                  {!showFeedback && exercises[currentQuestion].type === "sentence" && (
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

                  {showFeedback && currentQuestion === exercises.length - 1 && (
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
                        <Link to="/" className="flex-1">
                          <Button className="w-full">
                            Menu Principal
                          </Button>
                        </Link>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Imperatif;
