import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle } from "lucide-react";
import { toast } from "sonner";

interface SentenceConstructionProps {
  instruction: string;
  words: string[];
  correctOrder: string[];
  onComplete: (isCorrect: boolean) => void;
  showFeedback: boolean;
}

export const SentenceConstruction = ({
  instruction,
  words,
  correctOrder,
  onComplete,
  showFeedback
}: SentenceConstructionProps) => {
  const [availableWords, setAvailableWords] = useState(words);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);

  // Reset state when words change (new exercise)
  useEffect(() => {
    setAvailableWords(words);
    setSelectedWords([]);
  }, [words]);

  const handleCheck = () => {
    if (selectedWords.length === 0) {
      toast.error("Construis une phrase d'abord!");
      return;
    }
    const isCorrect = selectedWords.length === correctOrder.length &&
      selectedWords.every((word, index) => word === correctOrder[index]);
    onComplete(isCorrect);
  };

  const handleWordClick = (word: string, fromAvailable: boolean) => {
    if (showFeedback) return;

    if (fromAvailable) {
      setSelectedWords([...selectedWords, word]);
      setAvailableWords(availableWords.filter((w, i) => 
        i !== availableWords.indexOf(word)
      ));
    } else {
      setAvailableWords([...availableWords, word]);
      setSelectedWords(selectedWords.filter((w, i) => 
        i !== selectedWords.indexOf(word)
      ));
    }
  };

  const isCorrect = showFeedback && 
    selectedWords.length === correctOrder.length &&
    selectedWords.every((word, index) => word === correctOrder[index]);

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">{instruction}</h3>
      
      <div className="min-h-[80px] p-4 border-2 border-dashed rounded-lg bg-muted/30">
        <p className="text-sm text-muted-foreground mb-2">Ta phrase:</p>
        <div className="flex flex-wrap gap-2 min-h-[40px]">
          {selectedWords.map((word, index) => (
            <Button
              key={index}
              variant="secondary"
              size="sm"
              onClick={() => handleWordClick(word, false)}
              disabled={showFeedback}
              className={showFeedback ? (isCorrect ? 'bg-success/20 border-success' : 'bg-destructive/20 border-destructive') : ''}
            >
              {word}
            </Button>
          ))}
        </div>
      </div>

      <div className="p-4 border-2 rounded-lg bg-background">
        <p className="text-sm text-muted-foreground mb-2">Mots disponibles:</p>
        <div className="flex flex-wrap gap-2">
          {availableWords.map((word, index) => (
            <Button
              key={index}
              variant="outline"
              size="sm"
              onClick={() => handleWordClick(word, true)}
              disabled={showFeedback}
            >
              {word}
            </Button>
          ))}
        </div>
      </div>

      {!showFeedback && (
        <Button 
          onClick={handleCheck} 
          className="w-full"
          disabled={selectedWords.length === 0}
        >
          Vérifier
        </Button>
      )}

      {showFeedback && (
        <div className={`flex items-center gap-2 p-4 rounded-lg ${
          isCorrect ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'
        }`}>
          {isCorrect ? (
            <>
              <CheckCircle2 className="h-5 w-5" />
              <span>Parfait! La phrase est correcte!</span>
            </>
          ) : (
            <>
              <XCircle className="h-5 w-5" />
              <div>
                <p>Pas tout à fait...</p>
                <p className="text-sm mt-1">
                  Réponse correcte: <strong>{correctOrder.join(" ")}</strong>
                </p>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
