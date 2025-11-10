import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, CheckCircle2, XCircle } from "lucide-react";
import { toast } from "sonner";

const Subjonctif = () => {
  const [showExercise, setShowExercise] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);

  const exercises = [
    {
      question: "Il faut que tu _____ tes devoirs.",
      options: ["fais", "fasses", "feras", "as fait"],
      correct: "fasses",
      explanation: "Après 'il faut que', on utilise toujours le subjonctif!"
    },
    {
      question: "Je veux que nous _____ ensemble.",
      options: ["travaillons", "travaillions", "travaillerons", "avons travaillé"],
      correct: "travaillions",
      explanation: "Les verbes de volonté déclenchent le subjonctif."
    },
    {
      question: "C'est dommage qu'il _____ malade.",
      options: ["est", "soit", "sera", "a été"],
      correct: "soit",
      explanation: "Les expressions d'émotion utilisent le subjonctif!"
    },
    {
      question: "J'ai peur que vous ne _____ pas.",
      options: ["comprenez", "compreniez", "comprendrez", "avez compris"],
      correct: "compreniez",
      explanation: "La peur est une émotion → subjonctif!"
    },
    {
      question: "Il est possible qu'ils _____ en retard.",
      options: ["sont", "soient", "seront", "étaient"],
      correct: "soient",
      explanation: "L'incertitude demande le subjonctif."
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
      toast.success("Parfait! 🎉", {
        description: exercises[currentQuestion].explanation
      });
    } else {
      toast.error("Essaie encore...", {
        description: exercises[currentQuestion].explanation
      });
    }

    setTimeout(() => {
      if (currentQuestion < exercises.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer("");
        setShowFeedback(false);
      } else {
        toast.success(`Fini! Score: ${isCorrect ? score + 20 : score}/100`);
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

                <div>
                  <h3 className="font-semibold text-lg mb-2">Exemples:</h3>
                  <div className="space-y-2 bg-muted p-4 rounded-lg">
                    <p>• Il faut que tu <strong>viennes</strong> à la fête.</p>
                    <p>• Je suis content que vous <strong>soyez</strong> là.</p>
                    <p>• Elle doute qu'il <strong>puisse</strong> gagner.</p>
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
                              : 'border-border hover:border-accent'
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
                        {score >= 80 ? "Incroyable! 🌟" : score >= 60 ? "Bien joué! 👏" : "Pratique encore! 📚"}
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

export default Subjonctif;
