import { useEffect, useCallback } from 'react';

/**
 * Custom hook that uses IntersectionObserver to toggle
 * scroll-reveal animations EVERY TIME elements enter/leave the viewport.
 * Elements get the 'active' class added on enter, removed on exit.
 */
const useScrollReveal = () => {
  const observe = useCallback(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          } else {
            entry.target.classList.remove('active');
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  useEffect(() => {
    // Small delay to let DOM settle after route changes
    const timeout = setTimeout(observe, 100);
    return () => clearTimeout(timeout);
  }, [observe]);
};

export default useScrollReveal;
