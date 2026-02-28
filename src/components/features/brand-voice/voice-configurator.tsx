"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ToneSelector } from "./tone-selector";
import { PersonalitySelector } from "./personality-selector";
import { AttributesSliders } from "./attributes-sliders";
import { VoicePreview } from "./voice-preview";
import type { TonePreset, PersonalityTrait, VoiceAttributes, BrandVoice } from "@/types/brand-voice";
import { Save, X } from "lucide-react";

interface VoiceConfiguratorProps {
  initialData?: Partial<BrandVoice>;
  onSave: (data: VoiceConfiguratorData) => void;
  onCancel?: () => void;
}

export interface VoiceConfiguratorData {
  brandName: string;
  description?: string;
  tone: TonePreset[];
  personality: PersonalityTrait[];
  keywords: string[];
  attributes: VoiceAttributes;
}

const DEFAULT_ATTRIBUTES: VoiceAttributes = {
  formalCasual: 50,
  seriousPlayful: 50,
  informativeEntertaining: 50,
  conservativeBold: 50,
};

export function VoiceConfigurator({ initialData, onSave, onCancel }: VoiceConfiguratorProps) {
  const [brandName, setBrandName] = useState(initialData?.brandName || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [tone, setTone] = useState<TonePreset[]>(initialData?.tone || []);
  const [personality, setPersonality] = useState<PersonalityTrait[]>(initialData?.personality || []);
  const [attributes, setAttributes] = useState<VoiceAttributes>(
    initialData?.attributes || DEFAULT_ATTRIBUTES
  );
  const [keywordInput, setKeywordInput] = useState("");
  const [keywords, setKeywords] = useState<string[]>(initialData?.keywords || []);

  const handleAddKeyword = () => {
    const trimmed = keywordInput.trim();
    if (trimmed && !keywords.includes(trimmed)) {
      setKeywords([...keywords, trimmed]);
      setKeywordInput("");
    }
  };

  const handleRemoveKeyword = (keyword: string) => {
    setKeywords(keywords.filter((k) => k !== keyword));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddKeyword();
    }
  };

  const handleSave = () => {
    if (!brandName.trim()) {
      alert("Please enter a brand name");
      return;
    }

    if (tone.length === 0) {
      alert("Please select at least one tone");
      return;
    }

    onSave({
      brandName: brandName.trim(),
      description: description.trim() || undefined,
      tone,
      personality,
      keywords,
      attributes,
    });
  };

  const canSave = brandName.trim().length > 0 && tone.length > 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main Configuration */}
      <div className="lg:col-span-2 space-y-6">
        {/* Basic Info */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="brandName">Brand Name *</Label>
            <Input
              id="brandName"
              placeholder="Enter your brand name"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea
              id="description"
              placeholder="Briefly describe your brand..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </div>
        </div>

        {/* Tone Selector */}
        <ToneSelector selectedTones={tone} onTonesChange={setTone} />

        {/* Personality Selector */}
        <PersonalitySelector selectedTraits={personality} onTraitsChange={setPersonality} />

        {/* Attributes Sliders */}
        <AttributesSliders attributes={attributes} onAttributesChange={setAttributes} />

        {/* Keywords */}
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold">Keywords</h3>
            <p className="text-sm text-muted-foreground">
              Add keywords that represent your brand
            </p>
          </div>

          <div className="flex gap-2">
            <Input
              placeholder="Add a keyword..."
              value={keywordInput}
              onChange={(e) => setKeywordInput(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <Button type="button" onClick={handleAddKeyword} variant="outline">
              Add
            </Button>
          </div>

          {keywords.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {keywords.map((keyword) => (
                <div
                  key={keyword}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                >
                  <span>{keyword}</span>
                  <button
                    onClick={() => handleRemoveKeyword(keyword)}
                    className="hover:bg-primary/20 rounded-full p-0.5 transition-colors"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-4 border-t">
          {onCancel && (
            <Button variant="outline" onClick={onCancel}>
              Cancel
            </Button>
          )}
          <Button onClick={handleSave} disabled={!canSave} className="ml-auto">
            <Save className="h-4 w-4 mr-2" />
            Save Brand Voice
          </Button>
        </div>
      </div>

      {/* Preview Sidebar */}
      <div className="lg:col-span-1">
        <div className="sticky top-6">
          <VoicePreview
            brandName={brandName}
            tone={tone}
            personality={personality}
            attributes={attributes}
            keywords={keywords}
          />
        </div>
      </div>
    </div>
  );
}
