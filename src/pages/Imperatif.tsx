import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, CheckCircle2, XCircle } from "lucide-react";
import { toast } from "sonner";

const Imperatif = () => {
  const [showExercise, setShowExercise] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);

  const exercises = [
    {
      question: "Comment dit-on 'Finish your homework!' en français?",
      options: ["Finis tes devoirs!", "Finit tes devoirs!", "Finissez tes devoirs!", "Finir tes devoirs!"],
      correct: "Finis tes devoirs!",
      explanation: "On utilise 'finis' pour 'tu' à l'impératif (sans 's' final pour -er verbes)."
    },
    {
      question: "Quelle est la forme correcte? (dire à votre professeur d'attendre)",
      options: ["Attends!", "Attendez!", "Attendons!", "Attendre!"],
      correct: "Attendez!",
      explanation: "On utilise 'vous' pour parler poliment."
    },
    {
      question: "Transforme en impératif négatif: 'Parle en classe'",
      options: ["Ne parle pas en classe!", "Ne parles pas en classe!", "Parle ne pas en classe!", "Pas parle en classe!"],
      correct: "Ne parle pas en classe!",
      explanation: "Négatif: ne + verbe + pas"
    },
    {
      question: "Comment dit-on 'Let's go to the movies!' en français?",
      options: ["Vas au cinéma!", "Allez au cinéma!", "Allons au cinéma!", "Aller au cinéma!"],
      correct: "Allons au cinéma!",
      explanation: "'Nous' à l'impératif = suggestion de groupe!"
    },
    {
      question: "Quel verbe est irrégulier à l'impératif?",
      options: ["Manger", "Parler", "Être", "Finir"],
      correct: "Être",
      explanation: "Être: sois, soyez, soyons (irrégulier!)"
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
      toast.success("Super! 🎯", {
        description: exercises[currentQuestion].explanation
      });
    } else {
      toast.error("Réessaie!", {
        description: exercises[currentQuestion].explanation
      });
    }

    setTimeout(() => {
      if (currentQuestion < exercises.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer("");
        setShowFeedback(false);
      } else {
        toast.success(`Terminé! Score: ${isCorrect ? score + 20 : score}/100`);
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
                  <h3 className="font-semibold text-lg mb-2">Verbes irréguliers:</h3>
                  <div className="space-y-2 bg-muted p-4 rounded-lg">
                    <p>• <strong>Être</strong>: Sois! Soyons! Soyez!</p>
                    <p>• <strong>Avoir</strong>: Aie! Ayons! Ayez!</p>
                    <p>• <strong>Savoir</strong>: Sache! Sachons! Sachez!</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-2">Forme négative:</h3>
                  <div className="space-y-2 bg-muted p-4 rounded-lg">
                    <p>• <strong>Ne</strong> mange <strong>pas</strong>!</p>
                    <p>• <strong>Ne</strong> parlez <strong>pas</strong>!</p>
                    <p>• <strong>N'</strong>oublie <strong>pas</strong>!</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-2">Exemples pratiques:</h3>
                  <div className="space-y-2 bg-muted p-4 rounded-lg">
                    <p>• <strong>Fais</strong> attention! (Be careful!)</p>
                    <p>• <strong>Allons-y</strong>! (Let's go!)</p>
                    <p>• <strong>Écoute</strong> bien! (Listen carefully!)</p>
                    <p>• <strong>Soyez</strong> patients! (Be patient!)</p>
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
                              : 'border-border hover:border-success'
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
                        {score >= 80 ? "Champion! 🏆" : score >= 60 ? "Bien fait! 💪" : "Continue! 🎯"}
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

export default Imperatif;
