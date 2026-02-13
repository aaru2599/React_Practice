import { useEffect, useState } from "react";
import { useDebounceCounter } from "./useDebounceCounter";
import { useThrottle } from "./useTrottle";

export const Counter = () => {
  const [count, setCount] = useState(0);
  const [click, setClick] = useState(0);
//   const debouncedClick = useDebounceCounter(click, 500);
const throttleClick = useThrottle(click, 500);
  useEffect(() => {
    if (throttleClick === 0) return;

    setCount((prev) => prev + 1);
  }, [throttleClick]);

  return (
    <div>
      <h1>Counter: {count}</h1>
      <h1>Clicks: {click}</h1>
      <button
        onClick={() => setClick((prev) => prev + 1)}
      >
        Increment
      </button>
    </div>
  );
};
