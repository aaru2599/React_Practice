import { useEffect, useRef, useState } from "react";

export const useThrottle = (value, delay) => {
  const [throttleValue, setThrottleValue] = useState(value);
  const lastExecuted = useRef(Date.now());
  useEffect(() => {
    const now=Date.now()
    if(now-lastExecuted.current>delay){
      lastExecuted.current=now;
      setThrottleValue(value)
    }
  }, [value, delay]);
  return throttleValue;
};

