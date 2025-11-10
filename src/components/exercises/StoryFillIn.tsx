import { Input } from "@/components/ui/input";
import { CheckCircle2, XCircle } from "lucide-react";

interface Blank {
  verb: string;
  correct: string;
}

interface StoryFillInProps {
  title: string;
  storyParts: string[];
  blanks: Blank[];
  answers: Record<number, string>;
  onAnswerChange: (index: number, value: string) => void;
  showFeedback: boolean;
}

export const StoryFillIn = ({
  title,
  storyParts,
  blanks,
  answers,
  onAnswerChange,
  showFeedback
}: StoryFillInProps) => {
  return (
    <div className="space-y-4">
      <h3 className="text-2xl font-bold text-primary mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground mb-4">
        Remplis les blancs avec les verbes à l'imparfait:
      </p>
      
      <div className="bg-muted/30 p-6 rounded-lg space-y-3 text-base leading-relaxed">
        {storyParts.map((part, index) => {
          if (index === storyParts.length - 1) {
            return <span key={index}>{part}</span>;
          }

          const blank = blanks[index];
          const userAnswer = answers[index] || "";
          const isCorrect = showFeedback && 
            userAnswer.toLowerCase().trim() === blank.correct.toLowerCase().trim();
          const isIncorrect = showFeedback && userAnswer && !isCorrect;

          return (
            <span key={index} className="inline">
              {part}
              <span className="inline-flex items-center mx-1 relative">
                <Input
                  value={userAnswer}
                  onChange={(e) => onAnswerChange(index, e.target.value)}
                  disabled={showFeedback}
                  className={`inline-block w-40 h-8 text-sm ${
                    isCorrect ? 'border-success bg-success/10' :
                    isIncorrect ? 'border-destructive bg-destructive/10' : ''
                  }`}
                  placeholder={`(${blank.verb})`}
                />
                {isCorrect && (
                  <CheckCircle2 className="h-4 w-4 text-success absolute -right-6" />
                )}
                {isIncorrect && (
                  <>
                    <XCircle className="h-4 w-4 text-destructive absolute -right-6" />
                    <span className="text-xs text-success absolute -bottom-5 left-0 whitespace-nowrap">
                      → {blank.correct}
                    </span>
                  </>
                )}
              </span>
            </span>
          );
        })}
      </div>

      {showFeedback && (
        <div className="mt-4 p-4 bg-primary/10 rounded-lg">
          <p className="text-sm font-semibold mb-2">Correction:</p>
          <div className="space-y-1 text-sm">
            {blanks.map((blank, index) => {
              const userAnswer = answers[index] || "";
              const isCorrect = userAnswer.toLowerCase().trim() === blank.correct.toLowerCase().trim();
              return (
                <div key={index} className="flex items-center gap-2">
                  {isCorrect ? (
                    <CheckCircle2 className="h-4 w-4 text-success flex-shrink-0" />
                  ) : (
                    <XCircle className="h-4 w-4 text-destructive flex-shrink-0" />
                  )}
                  <span>
                    <strong>{blank.verb}</strong>: {blank.correct}
                    {!isCorrect && userAnswer && (
                      <span className="text-muted-foreground"> (tu as écrit: {userAnswer})</span>
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
