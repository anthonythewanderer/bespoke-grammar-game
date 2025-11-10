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

const Subjonctif = () => {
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
      question: "Il faut que tu _____ tes devoirs.",
      options: ["fais", "fasses", "feras", "as fait"],
      correct: "fasses",
      explanation: "Après 'il faut que', on utilise toujours le subjonctif!",
      points: 10
    },
    {
      type: "fill-blank",
      question: "Je veux que nous _____ ensemble.",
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
      question: "J'ai peur que vous ne _____ pas.",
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
      question: "Je doute qu'elle _____ la vérité.",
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
    }

    setShowFeedback(true);

    if (isCorrect) {
      setScore(score + exercise.points);
      toast.success("Parfait! 🎉", {
        description: exercise.explanation
      });
    } else {
      toast.error("Essaie encore...", {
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
        toast.success(`Fini! Score: ${isCorrect ? score + exercise.points : score}/${totalPoints}`);
      }
    }, 2500);
  };

  const handleSentenceComplete = (isCorrect: boolean) => {
    const exercise = exercises[currentQuestion];
    setShowFeedback(true);

    if (isCorrect) {
      setScore(score + exercise.points);
      toast.success("Excellent! 🌟", {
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
        toast.success(`Fini! Score final: ${isCorrect ? score + exercise.points : score}/${totalPoints}`);
      }
    }, 2500);
  };

  const progress = ((currentQuestion + 1) / exercises.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-accent/10">
      <div className="container mx-auto px-4 py-8">
        <Link to="/">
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
                  <h3 className="font-semibold text-lg mb-2">Verbes irréguliers importants:</h3>
                  <div className="space-y-2 bg-muted p-4 rounded-lg">
                    <p>• <strong>être</strong>: que je <strong>sois</strong>, que tu <strong>sois</strong>, qu'il <strong>soit</strong></p>
                    <p>• <strong>avoir</strong>: que j'<strong>aie</strong>, que tu <strong>aies</strong>, qu'il <strong>ait</strong></p>
                    <p>• <strong>faire</strong>: que je <strong>fasse</strong>, que tu <strong>fasses</strong></p>
                    <p>• <strong>aller</strong>: que j'<strong>aille</strong>, que tu <strong>ailles</strong></p>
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
                        {score >= totalPoints * 0.8 ? "Incroyable! 🌟" : score >= totalPoints * 0.6 ? "Bien joué! 👏" : "Pratique encore! 📚"}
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

export default Subjonctif;
