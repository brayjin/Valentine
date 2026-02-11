"use client";

import { useCallback, useEffect } from "react";
import { Scene, useAppState } from "@/context/AppStateContext";

export function useSceneTimer(scene: Scene) {
  const { state, recordStartTime, resetStartTime } = useAppState();

  useEffect(() => {
    recordStartTime(Date.now());
    return () => {
      resetStartTime();
    };
  }, [recordStartTime, resetStartTime, scene]);

  const getElapsed = useCallback(() => {
    if (!state.startTime) {
      return 0;
    }
    return Date.now() - state.startTime;
  }, [state.startTime]);

  return {
    startTime: state.startTime,
    getElapsed,
  };
}
