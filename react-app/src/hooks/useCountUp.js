import { useEffect, useState } from 'react';

export function useCountUp(target, { decimals = 0, duration = 1800, active = true } = {}) {
  const [value, setValue] = useState(0);
  const [counting, setCounting] = useState(false);

  useEffect(() => {
    if (!active) return;
    setCounting(true);
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }
    let raf;
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / duration);
      const e = 1 - Math.pow(1 - p, 4);
      setValue(target * e);
      if (p < 1) raf = requestAnimationFrame(step);
      else setValue(target);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, active, duration]);

  return { value: value.toFixed(decimals), counting };
}
