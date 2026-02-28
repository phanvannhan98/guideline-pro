"use client";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { PersonalityTrait } from "@/types/brand-voice";
import { Check } from "lucide-react";

const PERSONALITY_OPTIONS: { value: PersonalityTrait; label: string; description: string }[] = [
  { value: "helpful", label: "Helpful", description: "Supportive and resourceful" },
  { value: "innovative", label: "Innovative", description: "Creative and cutting-edge" },
  { value: "trustworthy", label: "Trustworthy", description: "Dependable and ethical" },
  { value: "fun", label: "Fun", description: "Entertaining and joyful" },
  { value: "serious", label: "Serious", description: "Thoughtful and focused" },
  { value: "inspiring", label: "Inspiring", description: "Motivational and empowering" },
  { value: "expert", label: "Expert", description: "Knowledgeable and skilled" },
  { value: "relatable", label: "Relatable", description: "Down-to-earth and authentic" },
  { value: "premium", label: "Premium", description: "Luxurious and exclusive" },
  { value: "approachable", label: "Approachable", description: "Friendly and welcoming" },
  { value: "energetic", label: "Energetic", description: "Dynamic and enthusiastic" },
  { value: "calm", label: "Calm", description: "Peaceful and composed" },
];

interface PersonalitySelectorProps {
  selectedTraits: PersonalityTrait[];
  onTraitsChange: (traits: PersonalityTrait[]) => void;
  maxSelections?: number;
}

export function PersonalitySelector({
  selectedTraits,
  onTraitsChange,
  maxSelections = 5
}: PersonalitySelectorProps) {
  const toggleTrait = (trait: PersonalityTrait) => {
    if (selectedTraits.includes(trait)) {
      onTraitsChange(selectedTraits.filter((t) => t !== trait));
    } else if (selectedTraits.length < maxSelections) {
      onTraitsChange([...selectedTraits, trait]);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Personality Traits</h3>
          <p className="text-sm text-muted-foreground">
            Choose up to {maxSelections} traits that define your brand personality
          </p>
        </div>
        <Badge variant="secondary">
          {selectedTraits.length}/{maxSelections} selected
        </Badge>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
        {PERSONALITY_OPTIONS.map((option) => {
          const isSelected = selectedTraits.includes(option.value);
          const isDisabled = !isSelected && selectedTraits.length >= maxSelections;

          return (
            <Card
              key={option.value}
              className={`p-3 cursor-pointer transition-all ${
                isSelected
                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                  : isDisabled
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:border-primary/50 hover:shadow"
              }`}
              onClick={() => !isDisabled && toggleTrait(option.value)}
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <div
                    className={`flex-shrink-0 w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${
                      isSelected
                        ? "border-primary bg-primary"
                        : "border-muted-foreground"
                    }`}
                  >
                    {isSelected && <Check className="h-2.5 w-2.5 text-white" />}
                  </div>
                  <h4 className="font-medium text-sm">{option.label}</h4>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {option.description}
                </p>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
