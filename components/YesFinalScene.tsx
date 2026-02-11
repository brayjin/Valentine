"use client";

import { motion } from "framer-motion";
import { Card } from "./ui/Card";

const floatingHearts = [
  { x: "10%", delay: 0 },
  { x: "38%", delay: 0.6 },
  { x: "62%", delay: 0.3 },
  { x: "88%", delay: 0.9 },
];

export function YesFinalScene() {
  return (
    <Card className="relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/10 via-transparent to-rose-500/10 opacity-50" />
      
      {floatingHearts.map((heart) => (
        <motion.div
          key={heart.x}
          className="absolute text-2xl opacity-20 blur-[1px]"
          style={{ left: heart.x, top: "110%" }}
          animate={{ y: "-120vh", opacity: [0, 0.4, 0], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 10, repeat: Infinity, delay: heart.delay, ease: "linear" }}
        >
          ❤️
        </motion.div>
      ))}

      <div className="relative grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <motion.div
          className="space-y-8 text-left"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-rose-900/10 bg-white/40 px-4 py-1.5 backdrop-blur">
             <span className="text-xs uppercase tracking-widest text-rose-900/60">Final Protocol</span>
          </div>
          
          <h2 className="font-display text-5xl text-rose-900">
            I’m so glad you said yes. 
          </h2>
          
          <p className="max-w-xl text-lg font-light leading-relaxed text-rose-800/80">
            Distance bowed; we didn’t. Thank you for picking me. I’ll keep showing up—on calls, in playlists, in the
            tiny rituals that make a room feel like we both live there.
          </p>
          
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Spell stays strong.", 
              "No more curses—only inside jokes.", 
              "We keep the glow even on low battery.", 
              "Next step: see you in person."
            ].map((line, i) => (
                <motion.div 
                  key={line} 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + (i * 0.1) }}
                  className="flex items-center gap-3 text-sm font-light text-rose-900/70"
                >
                  <span className="h-px w-4 bg-rose-400" />
                  {line}
                </motion.div>
              ),
            )}
          </div>
        </motion.div>

        <motion.div
          className="glass-panel relative overflow-hidden rounded-[24px] border border-white/40 p-8"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-white/40 to-transparent z-0" />
          <div className="relative z-10 space-y-6 text-left">
            <p className="font-display text-sm uppercase tracking-widest text-rose-900/40">The Promise</p>
            <p className="font-display text-3xl text-rose-900">Us, in every timezone.</p>
            <p className="text-sm font-light leading-relaxed text-rose-800/60">
              I’ll carry this Yes through every call drop and boarding pass. When the day ends, we meet
              back here—same glow, just us.
            </p>
             
             <div className="py-6">
                <p className="font-display text-4xl text-rose-500 drop-shadow-sm">Happy Valentine's Day</p>
             </div>
            
            <div className="pt-4">
              <div className="h-px w-full bg-gradient-to-r from-transparent via-rose-900/10 to-transparent" />
            </div>
            
            <div className="flex justify-between items-end">
               <div className="text-xs uppercase tracking-widest text-rose-900/30">Status</div>
               <div className="text-xs uppercase tracking-widest text-emerald-600">Connected</div>
            </div>
          </div>
        </motion.div>
      </div>
    </Card>
  );
}
