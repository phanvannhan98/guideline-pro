"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { QuizQuestion } from "@/types/brand-voice";

interface QuizStepProps {
  question: QuizQuestion;
  selectedAnswer?: string;
  onSelectAnswer: (answerId: string) => void;
}

export function QuizStep({ question, selectedAnswer, onSelectAnswer }: QuizStepProps) {
  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="text-xl">{question.question}</CardTitle>
        {question.description && (
          <CardDescription className="text-base">{question.description}</CardDescription>
        )}
      </CardHeader>
      <CardContent>
        <RadioGroup value={selectedAnswer} onValueChange={onSelectAnswer}>
          <div className="space-y-3">
            {question.answers.map((answer) => (
              <div
                key={answer.id}
                className="flex items-start space-x-3 space-y-0 rounded-md border p-4 hover:bg-accent cursor-pointer transition-colors"
                onClick={() => onSelectAnswer(answer.id)}
              >
                <RadioGroupItem value={answer.id} id={answer.id} className="mt-0.5" />
                <div className="flex-1">
                  <Label
                    htmlFor={answer.id}
                    className="text-base font-medium cursor-pointer"
                  >
                    {answer.text}
                  </Label>
                  {answer.description && (
                    <p className="text-sm text-muted-foreground mt-1">
                      {answer.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </RadioGroup>
      </CardContent>
    </Card>
  );
}
