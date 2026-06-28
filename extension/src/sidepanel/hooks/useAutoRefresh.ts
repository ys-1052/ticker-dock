import { useEffect, useRef } from "react";

export const useAutoRefresh = (
  refreshFn: () => void,
  intervalSeconds: number,
  active: boolean,
) => {
  const refreshRef = useRef(refreshFn);

  // Keep latest reference
  useEffect(() => {
    refreshRef.current = refreshFn;
  }, [refreshFn]);

  useEffect(() => {
    if (!active) return;

    // Trigger initial refresh
    refreshRef.current();

    const intervalMs = intervalSeconds * 1000;
    const timerId = setInterval(() => {
      refreshRef.current();
    }, intervalMs);

    return () => {
      clearInterval(timerId);
    };
  }, [intervalSeconds, active]);
};
