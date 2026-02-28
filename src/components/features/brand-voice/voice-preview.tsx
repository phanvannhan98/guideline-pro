"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { TonePreset, PersonalityTrait, VoiceAttributes } from "@/types/brand-voice";
import { Eye, Megaphone, Users, Target } from "lucide-react";

interface VoicePreviewProps {
  brandName?: string;
  tone: TonePreset[];
  personality: PersonalityTrait[];
  attributes: VoiceAttributes;
  keywords?: string[];
}

export function VoicePreview({ brandName, tone, personality, attributes, keywords }: VoicePreviewProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Eye className="h-5 w-5 text-primary" />
          Brand Voice Preview
        </CardTitle>
        <CardDescription>
          {brandName ? `${brandName}'s brand voice profile` : "Your brand voice profile"}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Tone */}
        {tone.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Megaphone className="h-4 w-4 text-muted-foreground" />
              <h4 className="font-semibold text-sm">Tone</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {tone.map((t) => (
                <Badge key={t} variant="default" className="capitalize">
                  {t}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Personality */}
        {personality.length > 0 && (
          <>
            <Separator />
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <h4 className="font-semibold text-sm">Personality</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {personality.map((p) => (
                  <Badge key={p} variant="secondary" className="capitalize">
                    {p}
                  </Badge>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Attributes */}
        <Separator />
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Target className="h-4 w-4 text-muted-foreground" />
            <h4 className="font-semibold text-sm">Attributes</h4>
          </div>
          <div className="space-y-3">
            <AttributeBar
              value={attributes.formalCasual}
              leftLabel="Formal"
              rightLabel="Casual"
            />
            <AttributeBar
              value={attributes.seriousPlayful}
              leftLabel="Serious"
              rightLabel="Playful"
            />
            <AttributeBar
              value={attributes.informativeEntertaining}
              leftLabel="Informative"
              rightLabel="Entertaining"
            />
            <AttributeBar
              value={attributes.conservativeBold}
              leftLabel="Conservative"
              rightLabel="Bold"
            />
          </div>
        </div>

        {/* Keywords */}
        {keywords && keywords.length > 0 && (
          <>
            <Separator />
            <div className="space-y-3">
              <h4 className="font-semibold text-sm">Keywords</h4>
              <div className="flex flex-wrap gap-2">
                {keywords.map((keyword, index) => (
                  <Badge key={index} variant="outline">
                    {keyword}
                  </Badge>
                ))}
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

interface AttributeBarProps {
  value: number;
  leftLabel: string;
  rightLabel: string;
}

function AttributeBar({ value, leftLabel, rightLabel }: AttributeBarProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{leftLabel}</span>
        <span>{rightLabel}</span>
      </div>
      <div className="relative h-2 bg-muted rounded-full">
        <div
          className="absolute h-full bg-primary rounded-full transition-all"
          style={{ width: `${value}%` }}
        />
        <div
          className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-primary border-2 border-background rounded-full shadow-sm transition-all"
          style={{ left: `calc(${value}% - 0.375rem)` }}
        />
      </div>
    </div>
  );
}
