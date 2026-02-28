export type TonePreset = 
  | "professional"
  | "casual"
  | "friendly"
  | "bold"
  | "witty"
  | "authoritative"
  | "playful"
  | "inspiring"
  | "trustworthy"
  | "innovative";

export type PersonalityTrait =
  | "helpful"
  | "innovative"
  | "trustworthy"
  | "fun"
  | "serious"
  | "inspiring"
  | "expert"
  | "relatable"
  | "premium"
  | "approachable"
  | "energetic"
  | "calm";

export interface VoiceAttributes {
  formalCasual: number;           // 0 (formal) - 100 (casual)
  seriousPlayful: number;         // 0 (serious) - 100 (playful)
  informativeEntertaining: number; // 0 (informative) - 100 (entertaining)
  conservativeBold: number;       // 0 (conservative) - 100 (bold)
}

export interface VoiceGuidelines {
  dos: string[];
  donts: string[];
  vocabulary: {
    preferred: string[];
    avoid: string[];
  };
  exampleCaptions: string[];
  toneVariations: {
    context: string;
    example: string;
  }[];
}

export interface QuizAnswer {
  questionId: string;
  answerId: string;
  weight: number;
}

export interface QuizResults {
  answers: QuizAnswer[];
  scores: Record<string, number>;
  recommendedTone: TonePreset[];
  recommendedTraits: PersonalityTrait[];
  attributes: VoiceAttributes;
}

export interface BrandVoice {
  id: string;
  userId?: string;
  brandName: string;
  description?: string;
  tone: TonePreset[];
  personality: PersonalityTrait[];
  keywords: string[];
  attributes: VoiceAttributes;
  guidelines: VoiceGuidelines;
  quizResults?: QuizResults;
  createdAt: Date;
  updatedAt: Date;
  metadata: {
    isFavorite?: boolean;
    linkedGuidelineIds?: string[];
  };
}

export interface QuizQuestion {
  id: string;
  question: string;
  description?: string;
  order: number;
  answers: QuizAnswerOption[];
}

export interface QuizAnswerOption {
  id: string;
  text: string;
  description?: string;
  weights: {
    tone?: Partial<Record<TonePreset, number>>;
    traits?: Partial<Record<PersonalityTrait, number>>;
    attributes?: Partial<VoiceAttributes>;
  };
}

export type QuizStep = number;

export interface QuizState {
  currentStep: QuizStep;
  answers: Map<string, string>; // questionId -> answerId
  isComplete: boolean;
}
