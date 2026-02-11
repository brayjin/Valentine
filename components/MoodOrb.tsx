"use client";

import { motion } from "framer-motion";
import { useAppState } from "@/context/AppStateContext";
import { useEffect, useState } from "react";

const moodConfig = {
  neutral: {
    classes: "bg-slate-500/10 shadow-[0_0_15px_rgba(255,255,255,0.05)]",
    emoji: "🫧"
  },
  happy: {
    classes: "bg-rose-500/20 shadow-[0_0_25px_rgba(244,114,182,0.2)]",
    emoji: "🥰"
  },
  sad: {
    classes: "bg-indigo-500/20 shadow-[0_0_25px_rgba(99,102,241,0.2)]",
    emoji: "🥺"
  },
} as const;

export function MoodOrb() {
  const { state: { emojiMood } } = useAppState();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <motion.div
      className={`relative flex items-center justify-center h-16 w-16 rounded-full border border-white/20 backdrop-blur-md transition-all duration-500 ${moodConfig[emojiMood].classes}`}
      animate={{
        scale: emojiMood === "happy" ? [1, 1.1, 1] : 1,
        opacity: emojiMood === "sad" ? 0.8 : 1,
      }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/20 to-transparent opacity-30 pointer-events-none" />
      <motion.span 
        key={emojiMood}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.5 }}
        transition={{ duration: 0.3 }}
        className="text-2xl select-none"
        role="img"
        aria-label={`Mood: ${emojiMood}`}
      >
        {moodConfig[emojiMood].emoji}
      </motion.span>
    </motion.div>
  );
}
