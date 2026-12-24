import React from "react";
import { Composition } from "remotion";
import {
  BirthdayMillionaireClip1,
  BirthdayMillionaireClip2,
  BIRTHDAY_VIDEO_FRAMES,
} from "./BirthdayMillionaire";
import {
  BirthdayMillionaireClip3,
  BirthdayMillionaireClip4,
  BirthdayMillionaireClip5,
} from "./BirthdayContinuations";

const FPS = 30;

export const BirthdayRoot: React.FC = () => (
  <>
    <Composition
      id="BirthdayMillionaireClip1"
      component={BirthdayMillionaireClip1}
      durationInFrames={BIRTHDAY_VIDEO_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="BirthdayMillionaireClip2"
      component={BirthdayMillionaireClip2}
      durationInFrames={BIRTHDAY_VIDEO_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="BirthdayMillionaireClip3"
      component={BirthdayMillionaireClip3}
      durationInFrames={BIRTHDAY_VIDEO_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="BirthdayMillionaireClip4"
      component={BirthdayMillionaireClip4}
      durationInFrames={BIRTHDAY_VIDEO_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="BirthdayMillionaireClip5"
      component={BirthdayMillionaireClip5}
      durationInFrames={BIRTHDAY_VIDEO_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
    />
  </>
);
