"use client";

import { motion } from "framer-motion";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";
import { AnimatedText } from "./ui/AnimatedText";
import { SCENES, useAppState } from "@/context/AppStateContext";

export function IntroScene() {
  const { dispatchScene, setEmojiMood } = useAppState();

  const handleEnter = () => setEmojiMood("happy");
  const handleLeave = () => setEmojiMood("neutral");

  return (
    <div className="relative flex w-full items-center justify-center">
      <Card className="grid gap-12 text-left md:grid-cols-[1fr_0.8fr]">
        <div className="flex flex-col justify-center space-y-8">
          <div className="space-y-2">
            <AnimatedText text="Hey..." className="font-display text-5xl text-rose-900" />
            <AnimatedText
              text="A digital bridge for us."
              className="text-xl font-light text-rose-900/70"
              delay={0.4}
            />
          </div>
          <div className="space-y-4 text-lg leading-relaxed text-rose-900/70">
            <p>
              It listens, teases, and remembers us. The distance is just geography. 
            </p>
            <p>
              This is for the moments in between.
            </p>
          </div>
          <div className="pt-8">
            <Button
              onClick={() => dispatchScene(SCENES.QUESTION)}
              onMouseEnter={handleEnter}
              onMouseLeave={handleLeave}
              onFocus={handleEnter}
              onBlur={handleLeave}
            >
              Begin
            </Button>
          </div>
        </div>
        
        {/* Abstract Art / Decoration Side */}
        <motion.div
          className="glass-panel relative flex h-full min-h-[300px] flex-col justify-center space-y-6 p-10 shadow-[0_10px_30px_-10px_rgba(255,182,193,0.2)]"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
           <div className="space-y-4 text-base font-light text-rose-900/80">
            <p className="font-display text-2xl italic text-rose-900">What awaits...</p>
            <p>
              Late night talks and quiet understanding. Someone who stays.
            </p>
            <p>
              A warmth that makes the miles seem irrelevant.
            </p>
          </div>
          
           <div className="absolute right-0 top-0 -mr-16 -mt-16 h-32 w-32 rounded-full bg-rose-500/10 blur-2xl" />
           <div className="absolute bottom-0 left-0 -mb-16 -ml-16 h-40 w-40 rounded-full bg-rose-500/10 blur-3xl" />
        </motion.div>
      </Card>
    </div>
  );
}
