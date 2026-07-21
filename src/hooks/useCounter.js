import { useState, useEffect, useRef } from 'react';

/**
 * Custom hook that animates a number from 0 to `end` over `duration` ms.
 * Uses IntersectionObserver so the animation only starts when the element is visible.
 * Returns [count, ref] — attach ref to the DOM element wrapping the counter.
 */
const useCounter = (end, duration = 2000) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          let start = null;
          const step = (timestamp) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            // Ease-out cubic for a smooth deceleration
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) {
              requestAnimationFrame(step);
            }
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.unobserve(node);
  }, [end, duration]);

  // Update count immediately if 'end' value changes after initial animation
  useEffect(() => {
    if (hasAnimated.current) {
      setCount(end);
    }
  }, [end]);

  return [count, ref];
};

export default useCounter;
