"use client";

import { motion } from "framer-motion";
import { ChangeEvent, useId, useMemo, useState } from "react";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";
import { SCENES, useAppState } from "@/context/AppStateContext";

export function DistanceInteractionScene() {
  const { dispatchScene } = useAppState();
  const [value, setValue] = useState(40);
  const headingId = useId();
  const milesSaved = useMemo(() => Math.round((value / 100) * 4827), [value]);
  const minutesSaved = useMemo(() => Math.round((value / 100) * 720), [value]);

  const hint = useMemo(() => {
    if (value >= 99) {
      return "Physics says no.";
    }
    if (value >= 90) {
      return "Okay wow, effort noted.";
    }
    return "Almost close enough to steal a hoodie.";
  }, [value]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextValue = Math.min(Number(event.target.value), 99);
    setValue(nextValue);
  };

  return (
    <Card className="space-y-12">
      <div className="space-y-4 text-center">
        <h2 id={headingId} className="font-display text-4xl text-rose-900">
          Shorten the distance
        </h2>
        <p className="mx-auto max-w-xl text-lg font-light text-rose-900/60">
          I tuned it to stop just shy of teleportation. Consider it a simulation for the day we
          finally close the gap.
        </p>
      </div>
      
      <div className="space-y-8 py-4">
        <label htmlFor="distance-slider" className="flex flex-col items-center gap-4 text-sm">
          <span className="sr-only">Distance slider capped at 99 percent</span>
          <motion.div className="relative h-1 w-full max-w-lg cursor-pointer rounded-full bg-rose-900/10">
            <motion.div
              className="absolute left-0 top-0 h-full rounded-full bg-rose-500"
              animate={{ width: `${value}%` }}
              transition={{ duration: 0.1, ease: "easeOut" }}
            />
            <motion.div
              className="absolute top-1/2 h-6 w-6 -translate-y-1/2 rounded-full border border-rose-200 bg-white shadow-[0_0_15px_rgba(225,29,72,0.3)]"
              animate={{ left: `calc(${value}% - 12px)` }}
              transition={{ duration: 0.1, ease: "easeOut" }}
            />
            <input
              id="distance-slider"
              type="range"
              min={0}
              max={100}
              value={value}
              onChange={handleChange}
              className="absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent opacity-0"
              aria-labelledby={headingId}
              aria-valuemin={0}
              aria-valuemax={99}
              aria-valuenow={value}
            />
          </motion.div>
        </label>
        <p className="font-display text-xl text-rose-900" aria-live="polite">
          "{hint}"
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <div className="glass-panel p-6 text-left">
          <p className="text-xs uppercase tracking-widest text-rose-900/40">Progress</p>
          <p className="my-2 font-display text-4xl text-rose-900">{value}%</p>
          <p className="text-xs text-rose-900/50">Don’t let physics win.</p>
        </div>
        <div className="glass-panel p-6 text-left">
          <p className="text-xs uppercase tracking-widest text-rose-900/40">Miles Shaved</p>
          <p className="my-2 font-display text-4xl text-rose-900">{milesSaved}</p>
          <p className="text-xs text-rose-900/50">Flight miles rewired.</p>
        </div>
        <div className="glass-panel p-6 text-left">
          <p className="text-xs uppercase tracking-widest text-rose-900/40">Future Time</p>
           <p className="my-2 font-display text-4xl text-rose-900">{minutesSaved}</p>
          <p className="text-xs text-rose-900/50">Minutes saved for in-person.</p>
        </div>
      </div>
      
      <div className="text-center pt-4">
        <Button onClick={() => dispatchScene(SCENES.YES_FINAL)}>I’ll take that ❤️</Button>
      </div>
    </Card>
  );
}
