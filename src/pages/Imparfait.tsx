import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, CheckCircle2, XCircle } from "lucide-react";
import { toast } from "sonner";

const Imparfait = () => {
  const [showExercise, setShowExercise] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);

  const exercises = [
    {
      question: "Quand j'_____ petit, je jouais au hockey tous les jours.",
      options: ["suis", "étais", "ai été", "serai"],
      correct: "étais",
      explanation: "L'imparfait décrit une situation dans le passé."
    },
    {
      question: "Nous _____ souvent au parc le dimanche.",
      options: ["allions", "allons", "sommes allés", "irons"],
      correct: "allions",
      explanation: "Action répétée dans le passé = imparfait!"
    },
    {
      question: "Tu _____ tes devoirs quand je suis arrivé?",
      options: ["fais", "faisais", "as fait", "feras"],
      correct: "faisais",
      explanation: "Action en cours dans le passé."
    },
    {
      question: "Il _____ toujours de la pizza le vendredi.",
      options: ["mange", "mangeait", "a mangé", "mangera"],
      correct: "mangeait",
      explanation: "Habitude dans le passé = imparfait!"
    },
    {
      question: "Mes parents _____ très contents de mes notes.",
      options: ["sont", "étaient", "ont été", "seront"],
      correct: "étaient",
      explanation: "État dans le passé."
    }
  ];

  const handleAnswer = () => {
    if (!selectedAnswer) {
      toast.error("Choisis une réponse!");
      return;
    }

    const isCorrect = selectedAnswer === exercises[currentQuestion].correct;
    setShowFeedback(true);

    if (isCorrect) {
      setScore(score + 20);
      toast.success("Excellent! 🎉", {
        description: exercises[currentQuestion].explanation
      });
    } else {
      toast.error("Pas tout à fait...", {
        description: exercises[currentQuestion].explanation
      });
    }

    setTimeout(() => {
      if (currentQuestion < exercises.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer("");
        setShowFeedback(false);
      } else {
        toast.success(`Terminé! Score final: ${isCorrect ? score + 20 : score}/100`);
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
                    <CardTitle>Score: {score}/100</CardTitle>
                    <CardDescription>Question {currentQuestion + 1}/{exercises.length}</CardDescription>
                  </div>
                  <Progress value={progress} className="h-2" />
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">
                      {exercises[currentQuestion].question}
                    </h3>

                    <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer}>
                      {exercises[currentQuestion].options.map((option) => (
                        <div 
                          key={option} 
                          className={`flex items-center space-x-2 p-4 rounded-lg border-2 transition-all ${
                            showFeedback && option === exercises[currentQuestion].correct
                              ? 'border-success bg-success/10'
                              : showFeedback && option === selectedAnswer && option !== exercises[currentQuestion].correct
                              ? 'border-destructive bg-destructive/10'
                              : 'border-border hover:border-primary'
                          }`}
                        >
                          <RadioGroupItem value={option} id={option} disabled={showFeedback} />
                          <Label 
                            htmlFor={option} 
                            className="flex-1 cursor-pointer flex items-center justify-between"
                          >
                            {option}
                            {showFeedback && option === exercises[currentQuestion].correct && (
                              <CheckCircle2 className="h-5 w-5 text-success" />
                            )}
                            {showFeedback && option === selectedAnswer && option !== exercises[currentQuestion].correct && (
                              <XCircle className="h-5 w-5 text-destructive" />
                            )}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>

                  {!showFeedback && (
                    <Button 
                      onClick={handleAnswer}
                      className="w-full"
                      size="lg"
                    >
                      Vérifier
                    </Button>
                  )}

                  {showFeedback && currentQuestion === exercises.length - 1 && (
                    <div className="text-center space-y-4">
                      <p className="text-lg font-semibold">
                        {score >= 80 ? "Bravo! 🎉" : score >= 60 ? "Pas mal! 👍" : "Continue à pratiquer! 💪"}
                      </p>
                      <div className="flex gap-4">
                        <Button 
                          onClick={() => {
                            setCurrentQuestion(0);
                            setScore(0);
                            setSelectedAnswer("");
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
