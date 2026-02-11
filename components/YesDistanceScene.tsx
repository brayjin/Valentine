"use client";

import { motion } from "framer-motion";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";
import { SCENES, useAppState } from "@/context/AppStateContext";

export function YesDistanceScene() {
  const { dispatchScene } = useAppState();

  return (
    <Card className="space-y-12">
      <motion.div
        className="mx-auto h-px w-32 bg-gradient-to-r from-transparent via-rose-500 to-transparent"
        initial={{ scaleX: 0.3, opacity: 0 }}
        animate={{ scaleX: [0.3, 1.3, 1], opacity: 1 }}
        transition={{ duration: 1.4, ease: "easeInOut" }}
      />
      <div className="space-y-6 text-center">
        {[
          "You said yes across a map of variables.",
          "It traveled through glass and copper and somehow still reached my chest.",
          "I feel you here like the ghost of a sunbeam.",
        ].map((line, index) => (
          <motion.p
            key={line}
            className="font-display text-2xl text-rose-900"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.22 }}
          >
            {line}
          </motion.p>
        ))}
      </div>
      <div className="space-y-6 text-center">
        <p className="mx-auto max-w-xl text-lg font-light leading-relaxed text-rose-900/60">
          We are learning to date in the language of latency—turning minutes into letters, miles into
          patience, and weak Wi-Fi into proof we keep trying.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass-panel p-8 text-left">
          <p className="mb-4 font-display text-sm uppercase tracking-widest text-rose-600">Little Vows</p>
          <ul className="space-y-4 text-sm font-light text-rose-900/80">
            <li className="flex items-start gap-3">
               <span className="mt-1 block h-1 w-1 rounded-full bg-rose-500" />
               I will answer late-night pings like they are door knocks.
            </li>
            <li className="flex items-start gap-3">
               <span className="mt-1 block h-1 w-1 rounded-full bg-rose-500" />
               I will send your city sounds so you can borrow my morning.
            </li>
            <li className="flex items-start gap-3">
               <span className="mt-1 block h-1 w-1 rounded-full bg-rose-500" />
               I will measure distance in songs we loop together.
            </li>
          </ul>
        </div>
        <div className="rounded-2xl border border-rose-900/10 bg-white/40 p-8 text-left shadow-2xl">
          <p className="mb-4 font-display text-sm uppercase tracking-widest text-rose-900/40">Proof of Feeling</p>
          <p className="text-sm font-light leading-relaxed text-rose-900/80">
            If you pause and listen, there is a hum between us. It is not the router. It is us making
            a small country out of two apartments and a shared signal.
          </p>
          <div className="mt-8 flex items-center gap-2">
            <div className="flex -space-x-2">
               <div className="h-8 w-8 rounded-full bg-rose-500/10 ring-2 ring-white" />
               <div className="h-8 w-8 rounded-full bg-rose-500/20 ring-2 ring-white" />
            </div>
            <span className="text-xs text-rose-900/40 ml-2">Signal locked</span>
          </div>
        </div>
      </div>
      <div className="text-center space-y-4 pt-4">
        <p className="text-xs uppercase tracking-widest text-rose-900/30">Ready for the next tiny miracle?</p>
        <Button onClick={() => dispatchScene(SCENES.YES_INTERACTIVE)}>Show me the spark</Button>
      </div>
    </Card>
  );
}
