"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SCENES, useAppState } from "@/context/AppStateContext";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";

function randomOffset(radius = 140) {
  const angle = Math.random() * Math.PI * 2;
  const distance = Math.random() * radius;
  return {
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * (radius * 0.5),
  };
}

export function NoBeggingScene() {
  const { dispatchScene, setYesTiming, incrementNo, setEmojiMood } = useAppState();
  const [wanderTarget, setWanderTarget] = useState(() => randomOffset());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setWanderTarget(randomOffset());
    }, 1600);
    return () => window.clearInterval(interval);
  }, []);

  const handleYes = () => {
    setYesTiming("distance");
    dispatchScene(SCENES.YES_DISTANCE);
  };

  const handleNo = () => {
    incrementNo();
    setWanderTarget(randomOffset());
  };

  const handleYesEnter = () => setEmojiMood("happy");
  const handleNoEnter = () => setEmojiMood("sad");
  const resetMood = () => setEmojiMood("neutral");

  const wanderTransition = useMemo(
    () => ({ type: "spring" as const, stiffness: 120, damping: 14, mass: 0.8 }),
    [],
  );

  return (
    <Card className="space-y-12">
      <div className="space-y-6 text-center">
        <div className="flex flex-col gap-2">
            {["Okay.", "Wow.", "You’re committed to this bit."].map((line, index) => (
            <motion.p
                key={line}
                className="font-display text-3xl text-rose-900"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.18, ease: "easeOut" }}
            >
                {line}
            </motion.p>
            ))}
        </div>
        <p className="mx-auto max-w-xl text-lg font-light leading-relaxed text-rose-900/60">
          I went full data-analyst for this moment. The numbers suggest we are inevitable, 
          but I respect your dedication to the drama.
        </p>
      </div>
      
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <motion.div
          className="glass-panel p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
        >
          <p className="mb-6 font-display text-sm uppercase tracking-widest text-rose-900/40">Projection Model</p>
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
               <p className="font-display text-5xl text-rose-500">0.04%</p>
              <p className="mt-2 text-sm font-light text-rose-900/60">Probability you actually mean no.</p>
            </div>
            <div>
               <p className="font-display text-5xl text-blue-400">99.9%</p>
              <p className="mt-2 text-sm font-light text-rose-900/60">Probability you're just teasing me.</p>
            </div>
          </div>
          <div className="mt-8 flex items-center justify-between border-t border-rose-900/10 pt-4">
             <span className="text-sm font-light text-rose-900/50">Algorithm confidence:</span>
             <span className="font-display text-lg text-rose-900">Absolute</span>
          </div>
        </motion.div>
        
        <div className="flex flex-col items-center justify-between gap-6 rounded-[24px] border border-rose-900/10 bg-white/40 p-8 backdrop-blur-md">
          <p className="font-display text-sm uppercase tracking-widest text-rose-900/40">Decision</p>
          <Button
            className="w-full"
            onClick={handleYes}
            onMouseEnter={handleYesEnter}
            onMouseLeave={resetMood}
            onFocus={handleYesEnter}
            onBlur={resetMood}
          >
            Fine, Yes
          </Button>
          <div className="relative h-32 w-full">
            <motion.button
              onClick={handleNo}
              type="button"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-white/20 bg-black/50 px-5 py-2 text-sm text-white/60 backdrop-blur-md transition-colors hover:bg-black hover:text-white"
              animate={{ x: wanderTarget.x, y: wanderTarget.y, rotate: [-5, 5, -3] }}
              transition={{
                x: wanderTransition,
                y: wanderTransition,
                rotate: { repeat: Infinity, repeatType: "loop", duration: 4, ease: "easeInOut" },
              }}
              onPointerEnter={() => {
                handleNoEnter();
                setWanderTarget(randomOffset(150));
              }}
              onPointerMove={() => {
                handleNoEnter();
                setWanderTarget(randomOffset(150));
              }}
              onMouseLeave={resetMood}
              onBlur={resetMood}
              aria-label="Persistent no button"
            >
              no (whispered)
            </motion.button>
          </div>
        </div>
      </div>
      <p className="text-center text-xs uppercase tracking-widest text-white/30">
        Love negotiates.
      </p>
    </Card>
  );
}
