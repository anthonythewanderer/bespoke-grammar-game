import { Input } from "@/components/ui/input";
import { CheckCircle2, XCircle } from "lucide-react";

interface FillInTheBlankProps {
  question: string;
  answer: string;
  onAnswerChange: (value: string) => void;
  correctAnswer?: string;
  showFeedback: boolean;
}

export const FillInTheBlank = ({
  question,
  answer,
  onAnswerChange,
  correctAnswer,
  showFeedback
}: FillInTheBlankProps) => {
  const parts = question.split("_____");
  const isCorrect = showFeedback && answer.toLowerCase().trim() === correctAnswer?.toLowerCase().trim();
  const isIncorrect = showFeedback && answer && !isCorrect;

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">Remplis le blanc:</h3>
      <div className="flex flex-wrap items-center gap-2 text-lg">
        {parts.map((part, index) => (
          <span key={index} className="inline-flex items-center gap-2">
            {part}
            {index < parts.length - 1 && (
              <div className="relative inline-flex items-center">
                <Input
                  value={answer}
                  onChange={(e) => onAnswerChange(e.target.value)}
                  disabled={showFeedback}
                  className={`w-40 ${
                    isCorrect ? 'border-success bg-success/10' :
                    isIncorrect ? 'border-destructive bg-destructive/10' : ''
                  }`}
                  placeholder="..."
                />
                {isCorrect && (
                  <CheckCircle2 className="h-5 w-5 text-success absolute -right-7" />
                )}
                {isIncorrect && (
                  <XCircle className="h-5 w-5 text-destructive absolute -right-7" />
                )}
              </div>
            )}
          </span>
        ))}
      </div>
      {showFeedback && isIncorrect && (
        <p className="mt-3 text-sm text-muted-foreground">
          Réponse correcte: <strong className="text-success">{correctAnswer}</strong>
        </p>
      )}
    </div>
  );
};
