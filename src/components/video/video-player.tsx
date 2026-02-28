"use client";

import React, { useMemo } from "react";
import { Player } from "@remotion/player";
import { GuidelineVideo } from "./guideline-video";
import type { Guideline } from "@/types/guideline";

interface VideoPlayerProps {
  guideline: Guideline;
  className?: string;
}

export function VideoPlayer({ guideline, className }: VideoPlayerProps) {
  // Calculate total duration based on steps
  const totalDurationInFrames = useMemo(() => {
    const introDuration = 90; // 1.5 seconds
    const outroDuration = 60; // 1 second
    const stepsDuration = guideline.steps.reduce(
      (acc, step) => acc + step.duration_frames,
      0
    );
    return introDuration + stepsDuration + outroDuration;
  }, [guideline.steps]);

  return (
    <div className={className}>
      <Player
        component={GuidelineVideo}
        inputProps={{
          title: guideline.title,
          description: guideline.description,
          steps: guideline.steps,
        }}
        durationInFrames={totalDurationInFrames}
        compositionWidth={1920}
        compositionHeight={1080}
        fps={60}
        style={{
          width: "100%",
          aspectRatio: "16/9",
          borderRadius: 12,
          overflow: "hidden",
        }}
        controls
        autoPlay={false}
        loop={false}
        clickToPlay
        doubleClickToFullscreen
      />
    </div>
  );
}

export default VideoPlayer;
