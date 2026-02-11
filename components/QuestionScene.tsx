"use client";

import { useMemo, useEffect } from "react";
import { SCENES, useAppState } from "@/context/AppStateContext";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";
import { AnimatedText } from "./ui/AnimatedText";
import { useSceneTimer } from "@/hooks/useSceneTimer";
import { useNoButtonBehavior } from "@/hooks/useNoButtonEscape";
import { motion } from "framer-motion";

export function QuestionScene() {
  const { getElapsed } = useSceneTimer(SCENES.QUESTION);
  const { dispatchScene, incrementNo, setYesTiming, setEmojiMood } = useAppState();
  const {
    activated: noEscapeActive,
    tooltip: noEscapeTooltip,
    offset: noButtonOffset,
    handlePointerMove: handleNoPointerMove,
    start: startNoEscape,
  } = useNoButtonBehavior({ autoStart: false, duration: 10000 });
  
  // Set mood to sad when the button is in escape mode
  useEffect(() => {
    if (noEscapeActive) {
      setEmojiMood("sad");
    } else {
      setEmojiMood("neutral");
    }
  }, [noEscapeActive, setEmojiMood]);

  const promptCopy = useMemo(
    () => [
      "Will you be my Valentine?",
    ],
    [],
  );

  const handleYes = () => {
    const elapsed = getElapsed();
    if (elapsed < 2000) {
      setYesTiming("instant");
      dispatchScene(SCENES.YES_INSTANT);
    } else {
      setYesTiming("distance");
      dispatchScene(SCENES.YES_DISTANCE);
    }
  };

  const handleNo = () => {
    incrementNo();
    dispatchScene(SCENES.NO_MISCHIEF);
  };

  const handleYesEnter = () => setEmojiMood("happy");
  const handleNoEnter = () => setEmojiMood("sad");
  const resetMood = () => setEmojiMood("neutral");

  return (
    <Card className="space-y-12 py-16">
      <div className="space-y-4 text-center">
        <AnimatedText text={promptCopy[0]} className="font-display text-5xl text-rose-900" />
        <p className="mx-auto max-w-xl text-lg font-light text-rose-900/60">
          The miles don't matter when the connection is this real.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Yes Choice Visual */}
        <div className="group relative overflow-hidden rounded-2xl border border-rose-900/10 bg-white/40 p-8 text-left transition-colors hover:bg-white/60">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 h-32 w-32 rounded-full bg-rose-500/10 blur-2xl transition-all group-hover:bg-rose-500/20" />
          <h3 className="mb-2 font-display text-2xl text-rose-900">Yes</h3>
          <p className="text-sm font-light leading-relaxed text-rose-900/60">
            Accept the distance as a temporary detail. We are happening, right now.
          </p>
        </div>

        {/* No Choice Visual */}
        <div className="group relative overflow-hidden rounded-2xl border border-rose-900/10 bg-white/40 p-8 text-left transition-colors hover:bg-white/60">
           <div className="absolute bottom-0 left-0 -mb-16 -ml-16 h-32 w-32 rounded-full bg-indigo-500/10 blur-2xl transition-all group-hover:bg-indigo-500/20" />
          <h3 className="mb-2 font-display text-2xl text-rose-900">No</h3>
          <p className="text-sm font-light leading-relaxed text-rose-900/60">
            A playful denial. But we both know I'm stubborn enough to wait.
          </p>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center gap-6 sm:flex-row pt-4">
        <Button
          onClick={handleYes}
          onMouseEnter={handleYesEnter}
          onMouseLeave={resetMood}
          onFocus={handleYesEnter}
          onBlur={resetMood}
          className="min-w-[200px]"
        >
          Yes
        </Button>
        
        <motion.div
           animate={{
            x: noEscapeActive ? noButtonOffset.x : 0,
            y: noEscapeActive ? noButtonOffset.y : 0,
          }}
          transition={{
            type: "spring",
            stiffness: 800,
            damping: 15,
            mass: 0.5
          }}
          style={{ position: 'relative' }}
        >
          {noEscapeTooltip && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: -45 }}
              exit={{ opacity: 0 }}
              className="absolute left-1/2 top-0 -translate-x-1/2 whitespace-nowrap rounded bg-white px-3 py-1 text-xs font-semibold text-black shadow-lg"
            >
              {noEscapeTooltip}
              <div className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-white" />
            </motion.div>
          )}
          <Button
            onClick={handleNo}
            variant="secondary"
            onPointerEnter={(event) => {
              startNoEscape();
              handleNoEnter();
              handleNoPointerMove(event, true);
            }}
            onPointerMove={(event) => {
               if(noEscapeActive) handleNoPointerMove(event, false);
            }}
             className="min-w-[200px]"
          >
            No
          </Button>
        </motion.div>
      </div>
    </Card>
  );
}
