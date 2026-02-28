"use client";

import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";
import type { GuidelineStep } from "@/types/guideline";

interface StepSceneProps {
  step: GuidelineStep;
  stepNumber: number;
  totalSteps: number;
}

const StepScene: React.FC<StepSceneProps> = ({ step, stepNumber, totalSteps }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animations
  const titleOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  const titleY = spring({
    frame,
    fps,
    from: -20,
    to: 0,
    config: { damping: 12 },
  });

  const contentOpacity = interpolate(frame, [15, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  const codeOpacity = interpolate(frame, [30, 45], [0, 1], {
    extrapolateRight: "clamp",
  });

  const progressWidth = interpolate(
    frame,
    [0, step.duration_frames],
    [0, 100],
    { extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0f172a",
        fontFamily: "Inter, system-ui, sans-serif",
        padding: 60,
      }}
    >
      {/* Progress Bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          backgroundColor: "#1e293b",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progressWidth}%`,
            backgroundColor: "#6366f1",
            transition: "width 0.1s",
          }}
        />
      </div>

      {/* Step Counter */}
      <div
        style={{
          position: "absolute",
          top: 30,
          right: 60,
          color: "#64748b",
          fontSize: 18,
          fontWeight: 500,
        }}
      >
        {stepNumber}/{totalSteps}
      </div>

      {/* Step Number Badge */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          marginBottom: 24,
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: "50%",
            backgroundColor: "#6366f1",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          {stepNumber}
        </div>
        <h1
          style={{
            color: "white",
            fontSize: 42,
            fontWeight: 700,
            margin: 0,
          }}
        >
          {step.title}
        </h1>
      </div>

      {/* Goal */}
      <div
        style={{
          backgroundColor: "#1e1b4b",
          padding: "16px 24px",
          borderRadius: 12,
          marginBottom: 24,
          opacity: contentOpacity,
        }}
      >
        <div
          style={{
            color: "#a5b4fc",
            fontSize: 14,
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: 1,
            marginBottom: 8,
          }}
        >
          Mục tiêu
        </div>
        <div
          style={{
            color: "#e0e7ff",
            fontSize: 24,
            fontWeight: 500,
          }}
        >
          {step.goal}
        </div>
      </div>

      {/* Content */}
      <div
        style={{
          color: "#cbd5e1",
          fontSize: 22,
          lineHeight: 1.6,
          marginBottom: 24,
          opacity: contentOpacity,
        }}
      >
        {step.content}
      </div>

      {/* Code Block */}
      {step.code && (
        <div
          style={{
            backgroundColor: "#020617",
            padding: 24,
            borderRadius: 12,
            border: "1px solid #334155",
            opacity: codeOpacity,
          }}
        >
          <pre
            style={{
              color: "#22d3ee",
              fontSize: 20,
              fontFamily: "JetBrains Mono, monospace",
              margin: 0,
              whiteSpace: "pre-wrap",
              wordBreak: "break-all",
            }}
          >
            <code>{step.code}</code>
          </pre>
        </div>
      )}

      {/* Common Mistake Warning */}
      {step.common_mistake && frame > 60 && (
        <div
          style={{
            position: "absolute",
            bottom: 60,
            left: 60,
            right: 60,
            backgroundColor: "#451a03",
            padding: "16px 24px",
            borderRadius: 12,
            border: "1px solid #92400e",
            opacity: interpolate(frame, [60, 75], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              color: "#fbbf24",
              fontSize: 14,
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: 1,
              marginBottom: 4,
            }}
          >
            ⚠️ Dễ sai
          </div>
          <div
            style={{
              color: "#fde68a",
              fontSize: 18,
            }}
          >
            {step.common_mistake}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

interface GuidelineVideoProps {
  title: string;
  description: string;
  steps: GuidelineStep[];
}

export const GuidelineVideo: React.FC<GuidelineVideoProps> = ({
  title,
  description,
  steps,
}) => {
  // Calculate total duration
  const introDuration = 90; // 1.5 seconds at 60fps
  const outroDuration = 60; // 1 second at 60fps

  let currentFrame = introDuration;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      {/* Intro Sequence */}
      <Sequence from={0} durationInFrames={introDuration}>
        <IntroScene title={title} description={description} />
      </Sequence>

      {/* Step Sequences */}
      {steps.map((step, index) => {
        const from = currentFrame;
        currentFrame += step.duration_frames;

        return (
          <Sequence
            key={step.id}
            from={from}
            durationInFrames={step.duration_frames}
          >
            <StepScene
              step={step}
              stepNumber={index + 1}
              totalSteps={steps.length}
            />
          </Sequence>
        );
      })}

      {/* Outro Sequence */}
      <Sequence from={currentFrame} durationInFrames={outroDuration}>
        <OutroScene totalSteps={steps.length} />
      </Sequence>
    </AbsoluteFill>
  );
};

interface IntroSceneProps {
  title: string;
  description: string;
}

const IntroScene: React.FC<IntroSceneProps> = ({ title, description }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1]);
  const titleScale = spring({
    frame,
    fps,
    from: 0.8,
    to: 1,
    config: { damping: 12 },
  });

  const descOpacity = interpolate(frame, [20, 40], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0f172a",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 60,
      }}
    >
      <h1
        style={{
          color: "white",
          fontSize: 56,
          fontWeight: 800,
          textAlign: "center",
          margin: 0,
          marginBottom: 24,
          opacity: titleOpacity,
          transform: `scale(${titleScale})`,
        }}
      >
        {title}
      </h1>
      <p
        style={{
          color: "#94a3b8",
          fontSize: 28,
          textAlign: "center",
          margin: 0,
          maxWidth: 800,
          opacity: descOpacity,
        }}
      >
        {description}
      </p>
    </AbsoluteFill>
  );
};

interface OutroSceneProps {
  totalSteps: number;
}

const OutroScene: React.FC<OutroSceneProps> = ({ totalSteps }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 15], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0f172a",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity,
      }}
    >
      <div
        style={{
          width: 80,
          height: 80,
          borderRadius: "50%",
          backgroundColor: "#22c55e",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 24,
        }}
      >
        <span style={{ fontSize: 40 }}>✓</span>
      </div>
      <h2
        style={{
          color: "white",
          fontSize: 42,
          fontWeight: 700,
          margin: 0,
          marginBottom: 16,
        }}
      >
        Hoàn thành!
      </h2>
      <p
        style={{
          color: "#94a3b8",
          fontSize: 24,
        }}
      >
        {totalSteps} bước đã hoàn tất
      </p>
    </AbsoluteFill>
  );
};

export default GuidelineVideo;
