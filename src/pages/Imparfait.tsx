import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { MultipleChoice } from "@/components/exercises/MultipleChoice";
import { FillInTheBlank } from "@/components/exercises/FillInTheBlank";
import { ConjugationTable } from "@/components/exercises/ConjugationTable";
import { SentenceConstruction } from "@/components/exercises/SentenceConstruction";

const Imparfait = () => {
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
      question: "Quand j'_____ petit, je jouais au hockey tous les jours.",
      options: ["suis", "étais", "ai été", "serai"],
      correct: "étais",
      explanation: "L'imparfait décrit une situation dans le passé.",
      points: 10
    },
    {
      type: "fill-blank",
      question: "Nous _____ souvent au parc le dimanche.",
      correct: "allions",
      explanation: "Action répétée dans le passé = imparfait!",
      points: 10
    },
    {
      type: "multiple-choice",
      question: "Tu _____ tes devoirs quand je suis arrivé?",
      options: ["fais", "faisais", "as fait", "feras"],
      correct: "faisais",
      explanation: "Action en cours dans le passé.",
      points: 10
    },
    {
      type: "fill-blank",
      question: "Il _____ toujours de la pizza le vendredi.",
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
      question: "Pendant que vous _____ la télé, je faisais mes devoirs.",
      correct: "regardiez",
      explanation: "Deux actions simultanées dans le passé.",
      points: 10
    },
    {
      type: "multiple-choice",
      question: "Il _____ beau et les oiseaux chantaient.",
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
    }
  ];

  const totalPoints = exercises.reduce((sum, ex) => sum + ex.points, 0);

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
    } else if (exercise.type === "sentence") {
      return; // Handled by component
    }

    setShowFeedback(true);

    if (isCorrect) {
      setScore(score + exercise.points);
      toast.success("Excellent! 🎉", {
        description: exercise.explanation
      });
    } else {
      toast.error("Pas tout à fait...", {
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
        toast.success(`Terminé! Score final: ${isCorrect ? score + exercise.points : score}/${totalPoints}`);
      }
    }, 2500);
  };

  const handleSentenceComplete = (isCorrect: boolean) => {
    const exercise = exercises[currentQuestion];
    setShowFeedback(true);

    if (isCorrect) {
      setScore(score + exercise.points);
      toast.success("Parfait! 🎉", {
        description: exercise.explanation
      });
    } else {
      toast.error("Pas tout à fait...", {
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
        toast.success(`Terminé! Score final: ${isCorrect ? score + exercise.points : score}/${totalPoints}`);
      }
    }, 2500);
  };

  const progress = ((currentQuestion + 1) / exercises.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-primary/10">
      <div className="container mx-auto px-4 py-8">
        <Link to="/">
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
                  <h3 className="font-semibold text-lg mb-2">Exemples:</h3>
                  <div className="space-y-2 bg-muted p-4 rounded-lg">
                    <p>• Quand j'<strong>étais</strong> jeune, je <strong>jouais</strong> au soccer.</p>
                    <p>• Il <strong>faisait</strong> beau et les oiseaux <strong>chantaient</strong>.</p>
                    <p>• Nous <strong>allions</strong> à l'école tous les jours.</p>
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
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center mb-4">
                    <CardTitle>Score: {score}/{totalPoints}</CardTitle>
                    <CardDescription>Exercice {currentQuestion + 1}/{exercises.length}</CardDescription>
                  </div>
                  <Progress value={progress} className="h-2" />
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
                      accentColor="primary"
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
                        handleSentenceComplete(false); // Will be evaluated in component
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
                        {score >= totalPoints * 0.8 ? "Bravo! 🎉" : score >= totalPoints * 0.6 ? "Pas mal! 👍" : "Continue à pratiquer! 💪"}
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

export default Imparfait;
