"use client";

import { motion } from "framer-motion";
import { Fragment } from "react";

type AnimatedTextProps = {
  text: string;
  className?: string;
  delay?: number;
};

export function AnimatedText({ text, className = "", delay = 0 }: AnimatedTextProps) {
  const characters = Array.from(text);

  return (
    <motion.p
      className={className}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.035,
            delayChildren: delay,
          },
        },
      }}
    >
      {characters.map((char, index) => (
        <Fragment key={`${char}-${index}`}>
          {char === " " ? (
            <span>&nbsp;</span>
          ) : (
            <motion.span
              variants={{
                hidden: { opacity: 0, y: 6 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {char}
            </motion.span>
          )}
        </Fragment>
      ))}
    </motion.p>
  );
}
