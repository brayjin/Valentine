"use client";

import { createContext, useCallback, useContext, useMemo, useReducer } from "react";

export const SCENES = {
  INTRO: "INTRO",
  QUESTION: "QUESTION",
  YES_INSTANT: "YES_INSTANT",
  YES_DISTANCE: "YES_DISTANCE",
  YES_INTERACTIVE: "YES_INTERACTIVE",
  YES_FINAL: "YES_FINAL",
  NO_MISCHIEF: "NO_MISCHIEF",
  NO_BEGGING: "NO_BEGGING",
} as const;

type Scene = (typeof SCENES)[keyof typeof SCENES];
type YesTiming = "instant" | "distance" | null;

type AppState = {
  currentScene: Scene;
  startTime: number | null;
  noClickCount: number;
  yesTiming: YesTiming;
  emojiMood: "neutral" | "happy" | "sad";
};

type Action =
  | { type: "SET_SCENE"; scene: Scene }
  | { type: "SET_START_TIME"; startTime: number | null }
  | { type: "INCREMENT_NO" }
  | { type: "RESET_NO" }
  | { type: "SET_YES_TIMING"; yesTiming: YesTiming }
  | { type: "SET_EMOJI_MOOD"; emojiMood: "neutral" | "happy" | "sad" };

const initialState: AppState = {
  currentScene: SCENES.INTRO,
  startTime: null,
  noClickCount: 0,
  yesTiming: null,
  emojiMood: "neutral",
};

const transitions: Record<Scene, Scene[]> = {
  INTRO: [SCENES.QUESTION],
  QUESTION: [SCENES.YES_INSTANT, SCENES.YES_DISTANCE, SCENES.NO_MISCHIEF],
  YES_INSTANT: [SCENES.YES_DISTANCE],
  YES_DISTANCE: [SCENES.YES_INTERACTIVE],
  YES_INTERACTIVE: [SCENES.YES_FINAL],
  YES_FINAL: [],
  NO_MISCHIEF: [SCENES.YES_DISTANCE, SCENES.NO_BEGGING],
  NO_BEGGING: [SCENES.YES_DISTANCE],
};

function appStateReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "SET_SCENE": {
      if (state.currentScene === action.scene) {
        return state;
      }
      const permitted = transitions[state.currentScene] ?? [];
      if (!permitted.includes(action.scene)) {
        if (process.env.NODE_ENV !== "production") {
          console.warn(`Blocked transition from ${state.currentScene} to ${action.scene}`);
        }
        return state;
      }
      return {
        ...state,
        currentScene: action.scene,
      };
    }
    case "SET_START_TIME": {
      return { ...state, startTime: action.startTime };
    }
    case "INCREMENT_NO": {
      return { ...state, noClickCount: state.noClickCount + 1 };
    }
    case "RESET_NO": {
      return { ...state, noClickCount: 0 };
    }
    case "SET_YES_TIMING": {
      return { ...state, yesTiming: action.yesTiming };
    }
    case "SET_EMOJI_MOOD": {
      if (state.emojiMood === action.emojiMood) {
        return state;
      }
      return { ...state, emojiMood: action.emojiMood };
    }
    default:
      return state;
  }
}

type AppStateContextValue = {
  state: AppState;
  dispatchScene: (scene: Scene) => void;
  recordStartTime: (timestamp: number) => void;
  resetStartTime: () => void;
  incrementNo: () => void;
  resetNoClicks: () => void;
  setYesTiming: (timing: YesTiming) => void;
  setEmojiMood: (mood: "neutral" | "happy" | "sad") => void;
};

const AppStateContext = createContext<AppStateContextValue | undefined>(undefined);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appStateReducer, initialState);

  const dispatchScene = useCallback(
    (scene: Scene) => {
      dispatch({ type: "SET_SCENE", scene });
    },
    [dispatch],
  );

  const recordStartTime = useCallback(
    (timestamp: number) => {
      dispatch({ type: "SET_START_TIME", startTime: timestamp });
    },
    [dispatch],
  );

  const resetStartTime = useCallback(() => {
    dispatch({ type: "SET_START_TIME", startTime: null });
  }, [dispatch]);

  const incrementNo = useCallback(() => {
    dispatch({ type: "INCREMENT_NO" });
  }, [dispatch]);

  const resetNoClicks = useCallback(() => {
    dispatch({ type: "RESET_NO" });
  }, [dispatch]);

  const setYesTiming = useCallback(
    (timing: YesTiming) => {
      dispatch({ type: "SET_YES_TIMING", yesTiming: timing });
    },
    [dispatch],
  );

  const setEmojiMood = useCallback(
    (mood: "neutral" | "happy" | "sad") => {
      dispatch({ type: "SET_EMOJI_MOOD", emojiMood: mood });
    },
    [dispatch],
  );

  const value = useMemo<AppStateContextValue>(
    () => ({
      state,
      dispatchScene,
      recordStartTime,
      resetStartTime,
      incrementNo,
      resetNoClicks,
      setYesTiming,
      setEmojiMood,
    }),
    [state, dispatchScene, recordStartTime, resetStartTime, incrementNo, resetNoClicks, setYesTiming, setEmojiMood],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error("useAppState must be used within an AppStateProvider");
  }
  return context;
}

export type { AppState, Scene, YesTiming };
