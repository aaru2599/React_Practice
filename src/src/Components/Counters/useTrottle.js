import {  useEffect, useRef, useState } from "react";

export const useThrottle = (value, delay) => {
  const [throttleValue, setThrottleValue] = useState(value);
  const lastExecution = useRef(Date.now());
  useEffect(() => {
    const now = Date.now();
    if (now - lastExecution.current >= delay) {
      lastExecution.current = now;
      setThrottleValue(value);
    }
  }, [value, delay]);
  return throttleValue;
};
