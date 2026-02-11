"use client";

import { motion } from "framer-motion";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";
import { SCENES, useAppState } from "@/context/AppStateContext";

export function YesInstantScene() {
  const { dispatchScene } = useAppState();

  return (
    <Card className="space-y-12">
      <div className="space-y-4 text-center">
        {["That was fast.", "You didn’t even hesitate.", "I felt that from here."].map(
          (line, index) => (
            <motion.p
              key={line}
              className="font-display text-4xl text-rose-900"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              {line}
            </motion.p>
          ),
        )}
        <p className="mx-auto max-w-xl text-lg font-light leading-relaxed text-rose-900/60">
          Instant response energy. Somewhere, a future version of us just checked flight prices “for fun.”
        </p>
      </div>
      
      <motion.div
        className="glass-panel mx-auto flex max-w-2xl flex-col gap-8 p-8 text-left"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <p className="text-xs uppercase tracking-widest text-rose-900/40">Immediate Perks Unlocked</p>
        <ul className="grid gap-6 sm:grid-cols-2">
          <li className="space-y-2">
            <span className="font-display text-xl text-rose-900">Priority Queue</span>
            <p className="text-sm text-rose-900/50">Redeemable upon arrival, unlimited rollover hours.</p>
          </li>
          <li className="space-y-2">
            <span className="font-display text-xl text-rose-900">Timezone Sync</span>
            <p className="text-sm text-rose-900/50">Your 'Yes' just bridged the gap instantly.</p>
          </li>
        </ul>
      </motion.div>
      
      <div className="text-center">
        <Button onClick={() => dispatchScene(SCENES.YES_DISTANCE)}>Continue</Button>
      </div>
    </Card>
  );
}
