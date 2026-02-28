"use client";

import { Button } from "@/components/ui/button";
import { QuizStep } from "./quiz-step";
import { QuizProgress } from "./quiz-progress";
import { QuizResults } from "./quiz-results";
import { useQuiz } from "@/hooks/use-quiz";
import type { QuizQuestion, QuizResults as QuizResultsType, TonePreset, PersonalityTrait } from "@/types/brand-voice";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";

interface QuizContainerProps {
  questions: QuizQuestion[];
  onComplete: (results: QuizResultsType) => void;
  onCancel?: () => void;
}

export function QuizContainer({ questions, onComplete, onCancel }: QuizContainerProps) {
  const quiz = useQuiz({
    questions,
    onComplete: (answers) => {
      // Calculate results will be implemented in Task #4 (Generator Algorithm)
      // For now, just call onComplete with placeholder results
      const results: QuizResultsType = calculateQuizResults(answers, questions);
      onComplete(results);
    },
  });

  if (quiz.isComplete) {
    // Show results (will be populated by generator algorithm)
    const results: QuizResultsType = calculateQuizResults(quiz.answers, questions);

    return (
      <div className="flex flex-col items-center space-y-6 p-6">
        <QuizResults
          recommendedTone={results.recommendedTone}
          recommendedTraits={results.recommendedTraits}
          attributes={results.attributes}
        />
        <div className="flex gap-3">
          <Button variant="outline" onClick={quiz.reset}>
            Retake Quiz
          </Button>
          <Button onClick={() => onComplete(results)}>
            Continue with This Profile
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center space-y-6 p-6">
      <QuizProgress
        currentStep={quiz.currentStep}
        totalSteps={quiz.totalSteps}
        completedSteps={quiz.completedSteps}
      />

      <QuizStep
        question={quiz.currentQuestion}
        selectedAnswer={quiz.selectedAnswer}
        onSelectAnswer={quiz.selectAnswer}
      />

      <div className="flex gap-3 w-full max-w-2xl">
        <Button
          variant="outline"
          onClick={quiz.goToPrevious}
          disabled={!quiz.canGoPrevious}
        >
          <ChevronLeft className="h-4 w-4 mr-2" />
          Previous
        </Button>

        {onCancel && (
          <Button variant="ghost" onClick={onCancel} className="ml-auto">
            Cancel
          </Button>
        )}

        {quiz.canComplete ? (
          <Button
            onClick={quiz.completeQuiz}
            disabled={!quiz.isCurrentAnswered}
            className="ml-auto"
          >
            <Check className="h-4 w-4 mr-2" />
            Complete Quiz
          </Button>
        ) : (
          <Button
            onClick={quiz.goToNext}
            disabled={!quiz.canGoNext}
            className="ml-auto"
          >
            Next
            <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        )}
      </div>
    </div>
  );
}

// Placeholder function - will be replaced by Task #4 (Generator Algorithm)
function calculateQuizResults(
  answers: Map<string, string>,
  questions: QuizQuestion[]
): QuizResultsType {
  // This is a placeholder implementation
  // The real algorithm will be implemented in Task #4

  const toneScores: Record<string, number> = {};
  const traitScores: Record<string, number> = {};
  const attributeTotals = {
    formalCasual: 0,
    seriousPlayful: 0,
    informativeEntertaining: 0,
    conservativeBold: 0,
  };

  // Calculate scores from answers
  answers.forEach((answerId, questionId) => {
    const question = questions.find((q) => q.id === questionId);
    const answer = question?.answers.find((a) => a.id === answerId);

    if (answer?.weights) {
      // Tone scores
      if (answer.weights.tone) {
        Object.entries(answer.weights.tone).forEach(([tone, weight]) => {
          toneScores[tone] = (toneScores[tone] || 0) + weight;
        });
      }

      // Trait scores
      if (answer.weights.traits) {
        Object.entries(answer.weights.traits).forEach(([trait, weight]) => {
          traitScores[trait] = (traitScores[trait] || 0) + weight;
        });
      }

      // Attribute scores
      if (answer.weights.attributes) {
        Object.entries(answer.weights.attributes).forEach(([attr, weight]) => {
          if (attr in attributeTotals) {
            attributeTotals[attr as keyof typeof attributeTotals] += weight;
          }
        });
      }
    }
  });

  // Get top tones (max 3)
  const recommendedTone = Object.entries(toneScores)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([tone]) => tone as TonePreset);

  // Get top traits (max 5)
  const recommendedTraits = Object.entries(traitScores)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([trait]) => trait as PersonalityTrait);

  // Normalize attributes to 0-100 scale
  const attributes = {
    formalCasual: Math.max(0, Math.min(100, 50 + attributeTotals.formalCasual)),
    seriousPlayful: Math.max(0, Math.min(100, 50 + attributeTotals.seriousPlayful)),
    informativeEntertaining: Math.max(0, Math.min(100, 50 + attributeTotals.informativeEntertaining)),
    conservativeBold: Math.max(0, Math.min(100, 50 + attributeTotals.conservativeBold)),
  };

  return {
    answers: Array.from(answers.entries()).map(([questionId, answerId]) => ({
      questionId,
      answerId,
      weight: 1,
    })),
    scores: { ...toneScores, ...traitScores },
    recommendedTone,
    recommendedTraits,
    attributes,
  };
}
