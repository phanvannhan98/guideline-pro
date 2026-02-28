"use client";

import { Slider } from "@/components/ui/slider";
import type { VoiceAttributes } from "@/types/brand-voice";

interface AttributeConfig {
  key: keyof VoiceAttributes;
  leftLabel: string;
  rightLabel: string;
  description: string;
}

const ATTRIBUTE_CONFIGS: AttributeConfig[] = [
  {
    key: "formalCasual",
    leftLabel: "Formal",
    rightLabel: "Casual",
    description: "How formal or casual should your brand voice be?",
  },
  {
    key: "seriousPlayful",
    leftLabel: "Serious",
    rightLabel: "Playful",
    description: "Should your brand be serious and professional or fun and playful?",
  },
  {
    key: "informativeEntertaining",
    leftLabel: "Informative",
    rightLabel: "Entertaining",
    description: "Focus on educating your audience or entertaining them?",
  },
  {
    key: "conservativeBold",
    leftLabel: "Conservative",
    rightLabel: "Bold",
    description: "Play it safe or take risks with your messaging?",
  },
];

interface AttributesSlidersProps {
  attributes: VoiceAttributes;
  onAttributesChange: (attributes: VoiceAttributes) => void;
}

export function AttributesSliders({ attributes, onAttributesChange }: AttributesSlidersProps) {
  const handleSliderChange = (key: keyof VoiceAttributes, value: number[]) => {
    onAttributesChange({
      ...attributes,
      [key]: value[0],
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold">Voice Attributes</h3>
        <p className="text-sm text-muted-foreground">
          Fine-tune your brand voice characteristics
        </p>
      </div>

      <div className="space-y-6">
        {ATTRIBUTE_CONFIGS.map((config) => (
          <div key={config.key} className="space-y-3">
            <div>
              <p className="text-sm font-medium">{config.description}</p>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>{config.leftLabel}</span>
                <span className="font-medium text-foreground">
                  {attributes[config.key]}
                </span>
                <span>{config.rightLabel}</span>
              </div>
              <Slider
                value={[attributes[config.key]]}
                onValueChange={(value) => handleSliderChange(config.key, value)}
                min={0}
                max={100}
                step={1}
                className="w-full"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
