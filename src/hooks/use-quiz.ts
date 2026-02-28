"use client";

import { useState, useCallback } from "react";
import type { QuizQuestion, QuizState } from "@/types/brand-voice";

interface UseQuizOptions {
  questions: QuizQuestion[];
  onComplete?: (answers: Map<string, string>) => void;
}

export function useQuiz({ questions, onComplete }: UseQuizOptions) {
  const [state, setState] = useState<QuizState>({
    currentStep: 0,
    answers: new Map(),
    isComplete: false,
  });

  const currentQuestion = questions[state.currentStep];
  const totalSteps = questions.length;
  const completedSteps = Array.from(state.answers.keys()).map((qId) =>
    questions.findIndex((q) => q.id === qId)
  );

  const selectAnswer = useCallback((answerId: string) => {
    setState((prev) => {
      const newAnswers = new Map(prev.answers);
      newAnswers.set(currentQuestion.id, answerId);
      return {
        ...prev,
        answers: newAnswers,
      };
    });
  }, [currentQuestion]);

  const goToNext = useCallback(() => {
    setState((prev) => {
      if (prev.currentStep < questions.length - 1) {
        return {
          ...prev,
          currentStep: prev.currentStep + 1,
        };
      }
      return prev;
    });
  }, [questions.length]);

  const goToPrevious = useCallback(() => {
    setState((prev) => {
      if (prev.currentStep > 0) {
        return {
          ...prev,
          currentStep: prev.currentStep - 1,
        };
      }
      return prev;
    });
  }, []);

  const goToStep = useCallback((step: number) => {
    setState((prev) => ({
      ...prev,
      currentStep: Math.max(0, Math.min(step, questions.length - 1)),
    }));
  }, [questions.length]);

  const completeQuiz = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isComplete: true,
    }));
    if (onComplete) {
      onComplete(state.answers);
    }
  }, [onComplete, state.answers]);

  const reset = useCallback(() => {
    setState({
      currentStep: 0,
      answers: new Map(),
      isComplete: false,
    });
  }, []);

  const isCurrentAnswered = state.answers.has(currentQuestion?.id);
  const canGoNext = isCurrentAnswered && state.currentStep < totalSteps - 1;
  const canGoPrevious = state.currentStep > 0;
  const canComplete = state.answers.size === totalSteps && !state.isComplete;

  return {
    // State
    currentStep: state.currentStep,
    currentQuestion,
    selectedAnswer: state.answers.get(currentQuestion?.id),
    totalSteps,
    completedSteps,
    isComplete: state.isComplete,
    answers: state.answers,

    // Actions
    selectAnswer,
    goToNext,
    goToPrevious,
    goToStep,
    completeQuiz,
    reset,

    // Flags
    isCurrentAnswered,
    canGoNext,
    canGoPrevious,
    canComplete,
  };
}
