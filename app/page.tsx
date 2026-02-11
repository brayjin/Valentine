"use client";

import { SceneRenderer } from "@/components/SceneRenderer";
import { RomanticBackdrop } from "@/components/RomanticBackdrop";
import { MoodOrb } from "@/components/MoodOrb";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-20 sm:px-10">
      <RomanticBackdrop />
      <motion.div
        className="pointer-events-none absolute inset-0 -z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
      >
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/60 via-transparent to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-white/70 via-transparent to-transparent" />
      </motion.div>
      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center gap-10">
        <motion.div
          className="text-center text-xs uppercase tracking-[0.25em] text-rose-900/40 drop-shadow-sm"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
        >
          LONG DISTANCE DOES NOT MEAN LESS
        </motion.div>
        <SceneRenderer />
      </div>
      <div className="pointer-events-none absolute right-10 top-16 z-20">
        <MoodOrb />
      </div>
    </main>
  );
}
