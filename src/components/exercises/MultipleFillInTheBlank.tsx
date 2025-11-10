import { Input } from "@/components/ui/input";
import { CheckCircle2, XCircle } from "lucide-react";

interface MultipleFillInTheBlankProps {
  question: string;
  answers: Record<number, string>;
  onAnswerChange: (index: number, value: string) => void;
  correctAnswers: string[];
  showFeedback: boolean;
}

export const MultipleFillInTheBlank = ({
  question,
  answers,
  onAnswerChange,
  correctAnswers,
  showFeedback
}: MultipleFillInTheBlankProps) => {
  const parts = question.split("_____");
  
  const checkAnswer = (index: number) => {
    const userAnswer = answers[index]?.toLowerCase().trim() || "";
    const correctAnswer = correctAnswers[index]?.toLowerCase().trim() || "";
    return userAnswer === correctAnswer;
  };

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">Remplis les blancs:</h3>
      <div className="flex flex-wrap items-center gap-2 text-lg">
        {parts.map((part, index) => (
          <span key={index} className="inline-flex items-center gap-2">
            {part}
            {index < parts.length - 1 && (
              <div className="relative inline-flex items-center">
                <Input
                  value={answers[index] || ""}
                  onChange={(e) => onAnswerChange(index, e.target.value)}
                  disabled={showFeedback}
                  className={`w-40 ${
                    showFeedback && checkAnswer(index) ? 'border-success bg-success/10' :
                    showFeedback && answers[index] && !checkAnswer(index) ? 'border-destructive bg-destructive/10' : ''
                  }`}
                  placeholder="..."
                />
                {showFeedback && checkAnswer(index) && (
                  <CheckCircle2 className="h-5 w-5 text-success absolute -right-7" />
                )}
                {showFeedback && answers[index] && !checkAnswer(index) && (
                  <XCircle className="h-5 w-5 text-destructive absolute -right-7" />
                )}
              </div>
            )}
          </span>
        ))}
      </div>
      {showFeedback && (
        <div className="mt-3 space-y-1">
          {correctAnswers.map((correct, idx) => {
            const isCorrect = checkAnswer(idx);
            if (!isCorrect) {
              return (
                <p key={idx} className="text-sm text-muted-foreground">
                  Blanc {idx + 1}: <strong className="text-success">{correct}</strong>
                </p>
              );
            }
            return null;
          })}
        </div>
      )}
    </div>
  );
};
