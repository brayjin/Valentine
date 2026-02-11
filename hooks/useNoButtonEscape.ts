"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";

const TOOLTIP_MESSAGES = ["Are you sure?", "That felt personal."] as const;

type Options = {
  delay?: number;
  duration?: number;
  autoStart?: boolean;
};

export function useNoButtonBehavior({ delay = 3000, duration, autoStart = true }: Options = {}) {
  const [activated, setActivated] = useState(autoStart && delay <= 0);
  const [tooltipIndex, setTooltipIndex] = useState(0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const startTimerRef = useRef<number | null>(null);
  const endTimerRef = useRef<number | null>(null);

  const clearStartTimer = useCallback(() => {
    if (startTimerRef.current !== null) {
      window.clearTimeout(startTimerRef.current);
      startTimerRef.current = null;
    }
  }, []);

  const clearEndTimer = useCallback(() => {
    if (endTimerRef.current !== null) {
      window.clearTimeout(endTimerRef.current);
      endTimerRef.current = null;
    }
  }, []);

  const scheduleDeactivate = useCallback(() => {
    clearEndTimer();
    if (typeof duration === "number") {
      const timeout = Math.max(duration, 0);
      endTimerRef.current = window.setTimeout(() => {
        setActivated(false);
        setOffset({ x: 0, y: 0 });
      }, timeout);
    }
  }, [clearEndTimer, duration]);

  useEffect(() => {
    if (!autoStart) {
      return () => {
        clearStartTimer();
        clearEndTimer();
      };
    }

    if (delay <= 0) {
      scheduleDeactivate();
      return () => {
        clearStartTimer();
        clearEndTimer();
      };
    }

    startTimerRef.current = window.setTimeout(() => {
      setActivated(true);
      scheduleDeactivate();
    }, delay);

    return () => {
      clearStartTimer();
      clearEndTimer();
    };
  }, [autoStart, clearEndTimer, clearStartTimer, delay, scheduleDeactivate]);

  const cycleTooltip = useCallback(() => {
    setTooltipIndex((index) => (index + 1) % TOOLTIP_MESSAGES.length);
  }, []);

  const nudgeAway = useCallback(() => {
    const radius = 160;
    const x = (Math.random() - 0.5) * radius;
    const y = (Math.random() - 0.5) * radius;
    setOffset({ x, y });
  }, []);

  const start = useCallback(() => {
    setActivated((current) => {
      if (current) {
        return current;
      }
      nudgeAway();
      scheduleDeactivate();
      return true;
    });
  }, [nudgeAway, scheduleDeactivate]);

  const handlePointerMove = useCallback(
    (event?: ReactPointerEvent<HTMLButtonElement>, force = false) => {
      if (!activated && !force) {
        return;
      }
      cycleTooltip();
      if (event) {
        const rect = event.currentTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const deltaX = centerX - event.clientX;
        const deltaY = centerY - event.clientY;
        const distance = Math.hypot(deltaX, deltaY) || 1;
        const intensity = Math.max(200, Math.min(distance * 1.5, 320));
        const angle = Math.atan2(deltaY, deltaX);
        const x = Math.cos(angle) * intensity;
        const y = Math.sin(angle) * intensity;
        setOffset({ x, y });
        return;
      }
      nudgeAway();
    },
    [activated, cycleTooltip, nudgeAway],
  );

  return {
    activated,
    tooltip: TOOLTIP_MESSAGES[tooltipIndex],
    offset,
    handlePointerMove,
    start,
  };
}
