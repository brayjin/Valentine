"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  size: number;
  speedY: number;
  wobble: number;
  wobbleSpeed: number;
  hue: number;
  alpha: number;
};

const PARTICLE_COUNT = 40;

function createParticles(width: number, height: number): Particle[] {
  return Array.from({ length: PARTICLE_COUNT }, () => {
    const baseSize = Math.random() * 8 + 4; // Larger, softer bubbles
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      size: baseSize,
      speedY: Math.random() * 0.15 + 0.05,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: Math.random() * 0.005 + 0.002,
      // Pinks, Reds, Soft Whites
      hue: Math.random() > 0.3 ? 340 : 355, 
      alpha: Math.random() * 0.3 + 0.1,
    };
  });
}

export function RomanticBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles: Particle[] = createParticles(width, height);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      particles = createParticles(width, height);
    };
    resize();
    window.addEventListener("resize", resize);

    const update = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y -= p.speedY; // Float up
        p.wobble += p.wobbleSpeed;
        p.x += Math.sin(p.wobble) * 0.5;

        if (p.y < -50) {
          p.y = height + 50;
          p.x = Math.random() * width;
        }

        ctx.beginPath();
        // Draw heart shape roughly or just soft circles
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
        // Pink/Red gradient
        gradient.addColorStop(0, `hsla(${p.hue}, 90%, 85%, ${p.alpha})`);
        gradient.addColorStop(1, `hsla(${p.hue}, 90%, 90%, 0)`);
        ctx.fillStyle = gradient;
        ctx.fill();
      });

      animationRef.current = requestAnimationFrame(update);
    };

    update();

    return () => {
      window.removeEventListener("resize", resize);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-0 bg-rose-50/40">
      {/* Soft Pastel Gradients */}
      <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-pink-100/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-rose-100/60 to-transparent" />
       
      {/* Floating Blobs */}
      <motion.div 
        className="absolute left-[10%] top-[20%] h-96 w-96 rounded-full bg-rose-300/20 blur-[100px]"
        animate={{ scale: [1, 1.2, 1], x: [0, 50, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <motion.div 
         className="absolute right-[10%] bottom-[20%] h-80 w-80 rounded-full bg-pink-400/20 blur-[80px]"
         animate={{ scale: [1, 1.1, 1], y: [0, -40, 0] }}
         transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      
      <canvas ref={canvasRef} className="absolute inset-0 opacity-80" />
    </div>
  );
}
