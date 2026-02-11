"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { SCENES, useAppState } from "@/context/AppStateContext";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";
import { useNoButtonBehavior } from "@/hooks/useNoButtonEscape";

export function NoMischiefScene() {
  const {
    state: { noClickCount },
    dispatchScene,
    incrementNo,
    setYesTiming,
    setEmojiMood,
  } = useAppState();
  const { activated, tooltip, offset, handlePointerMove } = useNoButtonBehavior({ delay: 0 });

  useEffect(() => {
    if (activated) {
      setEmojiMood("sad");
    } else {
      setEmojiMood("neutral");
    }
  }, [activated, setEmojiMood]);

  const handleYes = () => {
    setYesTiming("distance");
    dispatchScene(SCENES.YES_DISTANCE);
  };

  const handleNo = () => {
    incrementNo();
    if (noClickCount + 1 >= 5) {
      dispatchScene(SCENES.NO_BEGGING);
    }
  };

  const handleYesEnter = () => setEmojiMood("happy");
  const handleNoEnter = () => setEmojiMood("sad");
  const resetMood = () => setEmojiMood("neutral");

  return (
    <Card className="space-y-12">
      <div className="flex flex-col gap-10 text-left lg:flex-row">
        <div className="space-y-6 lg:w-2/3">
           <h2 className="font-display text-4xl text-rose-900">Still pushing back?</h2>
           <p className="text-lg font-light leading-relaxed text-rose-900/60">
            Even across fiber and flights, I can tell when you’re grinning. Keep teasing
            me and the app switches to overprotective mode.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-rose-900/10 bg-white/40 p-6">
              <p className="mb-2 font-display text-sm uppercase tracking-widest text-rose-900/40">Evidence</p>
              <p className="text-sm text-rose-900/80">You hesitated. I saw the cursor hover properly.</p>
            </div>
            <div className="rounded-2xl border border-rose-900/10 bg-white/40 p-6 backdrop-blur-md">
              <p className="mb-2 font-display text-sm uppercase tracking-widest text-rose-900/40">Distance Report</p>
              <p className="text-sm text-rose-900/80">Latency: 182ms. Chemistry: 100% packet delivery.</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center rounded-[24px] border border-rose-900/10 bg-white/40 p-8 text-center backdrop-blur-sm lg:w-1/3">
          <p className="font-display text-sm uppercase tracking-widest text-rose-900/40">No click tally</p>
          <p className="my-4 font-display text-6xl text-rose-900">{noClickCount}</p>
          <p className="text-xs text-rose-900/50">Five more and we deploy the dramatic plan.</p>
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
          Fine, Yes
        </Button>
        <motion.div
           style={{ position: 'relative' }}
          animate={activated ? { rotate: [0, -2, 2, 0] } : { rotate: 0 }}
          transition={{ repeat: activated ? Infinity : 0, duration: 2, ease: "easeInOut" }}
        >
          <Button
            variant="secondary"
            onClick={handleNo}
            onPointerEnter={(event) => {
              handleNoEnter();
              handlePointerMove(event, true);
            }}
             onPointerMove={(event) => {
               if(activated) handlePointerMove(event, false);
            }}
            hoverScale={activated ? null : 1.02}
             className="min-w-[200px]"
             style={{ x: activated ? offset.x : 0, y: activated ? offset.y : 0, transition: "transform 0.2s ease-out" }}
          >
            Count Me (No)
          </Button>
        </motion.div>
      </div>
      
       {activated ? (
        <span className="block text-center text-sm font-light text-rose-400" role="status" aria-live="polite">
          {tooltip}
        </span>
      ) : (
        <span className="block text-center text-xs font-light tracking-widest text-white/30 uppercase">
            You have three seconds.
        </span>
      )}
    </Card>
  );
}
