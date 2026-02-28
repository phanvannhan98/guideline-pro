"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { TonePreset, PersonalityTrait, VoiceAttributes } from "@/types/brand-voice";
import { Sparkles, Users, Megaphone, Target } from "lucide-react";

interface QuizResultsProps {
  recommendedTone: TonePreset[];
  recommendedTraits: PersonalityTrait[];
  attributes: VoiceAttributes;
}

export function QuizResults({ recommendedTone, recommendedTraits, attributes }: QuizResultsProps) {
  return (
    <div className="w-full max-w-3xl space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Your Brand Voice Profile
          </CardTitle>
          <CardDescription>
            Based on your answers, here&apos;s your recommended brand voice
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Recommended Tone */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Megaphone className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold">Recommended Tone</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {recommendedTone.map((tone) => (
                <Badge key={tone} variant="default" className="px-3 py-1 text-sm capitalize">
                  {tone}
                </Badge>
              ))}
            </div>
          </div>

          <Separator />

          {/* Personality Traits */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold">Personality Traits</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {recommendedTraits.map((trait) => (
                <Badge key={trait} variant="secondary" className="px-3 py-1 text-sm capitalize">
                  {trait}
                </Badge>
              ))}
            </div>
          </div>

          <Separator />

          {/* Voice Attributes */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold">Voice Attributes</h3>
            </div>
            <div className="space-y-4">
              <AttributeSlider
                value={attributes.formalCasual}
                leftLabel="Formal"
                rightLabel="Casual"
              />
              <AttributeSlider
                value={attributes.seriousPlayful}
                leftLabel="Serious"
                rightLabel="Playful"
              />
              <AttributeSlider
                value={attributes.informativeEntertaining}
                leftLabel="Informative"
                rightLabel="Entertaining"
              />
              <AttributeSlider
                value={attributes.conservativeBold}
                leftLabel="Conservative"
                rightLabel="Bold"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

interface AttributeSliderProps {
  value: number;
  leftLabel: string;
  rightLabel: string;
}

function AttributeSlider({ value, leftLabel, rightLabel }: AttributeSliderProps) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm text-muted-foreground">
        <span>{leftLabel}</span>
        <span>{rightLabel}</span>
      </div>
      <div className="relative h-2 bg-muted rounded-full">
        <div
          className="absolute h-full bg-primary rounded-full transition-all"
          style={{ width: `${value}%` }}
        />
        <div
          className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-primary border-2 border-background rounded-full shadow-sm transition-all"
          style={{ left: `calc(${value}% - 0.5rem)` }}
        />
      </div>
    </div>
  );
}
