import { Input } from "@/components/ui/input";
import { CheckCircle2, XCircle } from "lucide-react";

interface ConjugationTableProps {
  verb: string;
  tense: string;
  answers: Record<string, string>;
  onAnswerChange: (pronoun: string, value: string) => void;
  correctAnswers?: Record<string, string>;
  showFeedback: boolean;
}

export const ConjugationTable = ({
  verb,
  tense,
  answers,
  onAnswerChange,
  correctAnswers,
  showFeedback
}: ConjugationTableProps) => {
  // Get pronouns from correctAnswers keys to handle different tenses
  const pronouns = correctAnswers ? Object.keys(correctAnswers) : [];

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">
        Conjugue le verbe <strong className="text-primary">"{verb}"</strong> au {tense}:
      </h3>
      <div className="space-y-3">
        {pronouns.map((pronoun) => {
          const userAnswer = answers[pronoun] || "";
          const correctAnswer = correctAnswers?.[pronoun] || "";
          const isCorrect = showFeedback && userAnswer.toLowerCase().trim() === correctAnswer.toLowerCase().trim();
          const isIncorrect = showFeedback && userAnswer && !isCorrect;

          return (
            <div key={pronoun} className="flex items-center gap-4">
              <div className="w-24 font-semibold">{pronoun}</div>
              <div className="relative flex-1">
                <Input
                  value={userAnswer}
                  onChange={(e) => onAnswerChange(pronoun, e.target.value)}
                  disabled={showFeedback}
                  className={`${
                    isCorrect ? 'border-success bg-success/10' :
                    isIncorrect ? 'border-destructive bg-destructive/10' : ''
                  }`}
                  placeholder="..."
                />
                {isCorrect && (
                  <CheckCircle2 className="h-5 w-5 text-success absolute right-3 top-1/2 -translate-y-1/2" />
                )}
                {isIncorrect && (
                  <>
                    <XCircle className="h-5 w-5 text-destructive absolute right-3 top-1/2 -translate-y-1/2" />
                    <span className="text-xs text-muted-foreground ml-2 absolute left-0 -bottom-5">
                      Correction: <strong className="text-success">{correctAnswer}</strong>
                    </span>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
