"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useAppState, SCENES } from "@/context/AppStateContext";
import { IntroScene } from "./IntroScene";
import { QuestionScene } from "./QuestionScene";
import { YesInstantScene } from "./YesInstantScene";
import { YesDistanceScene } from "./YesDistanceScene";
import { DistanceInteractionScene } from "./DistanceInteractionScene";
import { YesFinalScene } from "./YesFinalScene";
import { NoMischiefScene } from "./NoMischiefScene";
import { NoBeggingScene } from "./NoBeggingScene";
import { useMemo } from "react";

const sceneComponentMap = {
  [SCENES.INTRO]: IntroScene,
  [SCENES.QUESTION]: QuestionScene,
  [SCENES.YES_INSTANT]: YesInstantScene,
  [SCENES.YES_DISTANCE]: YesDistanceScene,
  [SCENES.YES_INTERACTIVE]: DistanceInteractionScene,
  [SCENES.YES_FINAL]: YesFinalScene,
  [SCENES.NO_MISCHIEF]: NoMischiefScene,
  [SCENES.NO_BEGGING]: NoBeggingScene,
} as const;

const transitionVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

export function SceneRenderer() {
  const {
    state: { currentScene },
  } = useAppState();

  const SceneComponent = useMemo(() => sceneComponentMap[currentScene], [currentScene]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentScene}
        variants={transitionVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="flex w-full justify-center"
      >
        <SceneComponent />
      </motion.div>
    </AnimatePresence>
  );
}
