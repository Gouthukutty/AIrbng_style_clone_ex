import { useState, useCallback } from "react";

export function useCarousel(length) {
  const [index, setIndex] = useState(0);
  const prev = useCallback((e) => {
    e?.stopPropagation();
    setIndex((i) => Math.max(i - 1, 0));
  }, []);
  const next = useCallback((e) => {
    e?.stopPropagation();
    setIndex((i) => Math.min(i + 1, length - 1));
  }, [length]);
  const goTo = useCallback((i) => setIndex(i), []);
  return { index, prev, next, goTo };
}