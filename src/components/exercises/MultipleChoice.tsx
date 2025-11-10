import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { CheckCircle2, XCircle } from "lucide-react";

interface MultipleChoiceProps {
  question: string;
  options: string[];
  selectedAnswer: string;
  onSelect: (value: string) => void;
  correctAnswer?: string;
  showFeedback: boolean;
  accentColor?: string;
}

export const MultipleChoice = ({
  question,
  options,
  selectedAnswer,
  onSelect,
  correctAnswer,
  showFeedback,
  accentColor = "primary"
}: MultipleChoiceProps) => {
  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">{question}</h3>
      <RadioGroup value={selectedAnswer} onValueChange={onSelect}>
        {options.map((option) => (
          <div 
            key={option} 
            className={`flex items-center space-x-2 p-4 rounded-lg border-2 transition-all ${
              showFeedback && option === correctAnswer
                ? 'border-success bg-success/10'
                : showFeedback && option === selectedAnswer && option !== correctAnswer
                ? 'border-destructive bg-destructive/10'
                : `border-border hover:border-${accentColor}`
            }`}
          >
            <RadioGroupItem value={option} id={option} disabled={showFeedback} />
            <Label 
              htmlFor={option} 
              className="flex-1 cursor-pointer flex items-center justify-between"
            >
              {option}
              {showFeedback && option === correctAnswer && (
                <CheckCircle2 className="h-5 w-5 text-success" />
              )}
              {showFeedback && option === selectedAnswer && option !== correctAnswer && (
                <XCircle className="h-5 w-5 text-destructive" />
              )}
            </Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
};
