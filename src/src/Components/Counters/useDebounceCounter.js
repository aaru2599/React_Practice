import { useEffect, useState } from "react";

export const useDebounceCounter = (value, delay) => {
  const [debouncedCounter, setDebouncedCounter] = useState(value);
  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedCounter(value);
    }, delay);
    return () => clearTimeout(timerId);
  },[value, delay]);
  return debouncedCounter
};
