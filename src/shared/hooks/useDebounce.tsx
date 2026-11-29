"use client";

import { useState, useEffect } from "react";

export const useDebounce = (value: string, delay = 300) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const trimmed = value.trim();

    if (trimmed === "") {
      setDebouncedValue("");
      return;
    }

    const timer = setTimeout(() => {
      setDebouncedValue(trimmed);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
};
