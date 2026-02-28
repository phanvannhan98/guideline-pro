"use client";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { TonePreset } from "@/types/brand-voice";
import { Check } from "lucide-react";

const TONE_OPTIONS: { value: TonePreset; label: string; description: string }[] = [
  { value: "professional", label: "Professional", description: "Formal and business-like" },
  { value: "casual", label: "Casual", description: "Relaxed and conversational" },
  { value: "friendly", label: "Friendly", description: "Warm and approachable" },
  { value: "bold", label: "Bold", description: "Confident and assertive" },
  { value: "witty", label: "Witty", description: "Clever and humorous" },
  { value: "authoritative", label: "Authoritative", description: "Expert and commanding" },
  { value: "playful", label: "Playful", description: "Fun and lighthearted" },
  { value: "inspiring", label: "Inspiring", description: "Motivating and uplifting" },
  { value: "trustworthy", label: "Trustworthy", description: "Reliable and honest" },
  { value: "innovative", label: "Innovative", description: "Creative and forward-thinking" },
];

interface ToneSelectorProps {
  selectedTones: TonePreset[];
  onTonesChange: (tones: TonePreset[]) => void;
  maxSelections?: number;
}

export function ToneSelector({ selectedTones, onTonesChange, maxSelections = 3 }: ToneSelectorProps) {
  const toggleTone = (tone: TonePreset) => {
    if (selectedTones.includes(tone)) {
      onTonesChange(selectedTones.filter((t) => t !== tone));
    } else if (selectedTones.length < maxSelections) {
      onTonesChange([...selectedTones, tone]);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Select Tone</h3>
          <p className="text-sm text-muted-foreground">
            Choose up to {maxSelections} tones that best describe your brand
          </p>
        </div>
        <Badge variant="secondary">
          {selectedTones.length}/{maxSelections} selected
        </Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {TONE_OPTIONS.map((option) => {
          const isSelected = selectedTones.includes(option.value);
          const isDisabled = !isSelected && selectedTones.length >= maxSelections;

          return (
            <Card
              key={option.value}
              className={`p-4 cursor-pointer transition-all ${
                isSelected
                  ? "border-primary bg-primary/5 ring-2 ring-primary ring-offset-2"
                  : isDisabled
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:border-primary/50 hover:shadow-md"
              }`}
              onClick={() => !isDisabled && toggleTone(option.value)}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                    isSelected
                      ? "border-primary bg-primary"
                      : "border-muted-foreground"
                  }`}
                >
                  {isSelected && <Check className="h-3 w-3 text-white" />}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{option.label}</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {option.description}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
