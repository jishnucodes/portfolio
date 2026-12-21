"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";

interface PreloaderContextValue {
  isDone: boolean;
  markDone: () => void;
}

const PreloaderContext = createContext<PreloaderContextValue>({
  isDone: false,
  markDone: () => {},
});

let hasCompletedPreloaderOnce = false;

export function PreloaderProvider({ children }: { children: ReactNode }) {
  const [isDone, setIsDone] = useState<boolean>(() => hasCompletedPreloaderOnce);

  const markDone = useCallback(() => {
    hasCompletedPreloaderOnce = true;
    setIsDone(true);
  }, []);

  return (
    <PreloaderContext.Provider value={{ isDone, markDone }}>
      {children}
    </PreloaderContext.Provider>
  );
}

export function usePreloaderState() {
  return useContext(PreloaderContext);
}
