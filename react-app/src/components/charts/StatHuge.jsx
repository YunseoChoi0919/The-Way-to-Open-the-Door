import { useEffect, useRef, useState } from 'react';
import { useCountUp } from '../../hooks/useCountUp.js';
import { whenIntroDone } from '../../hooks/useReveal.jsx';

export default function StatHuge({ target, decimals = 0, suffix = '', ariaLabel }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let io;
    const off = whenIntroDone(() => {
      io = new IntersectionObserver((ents) => {
        ents.forEach((en) => {
          if (en.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        });
      }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
      io.observe(el);
    });
    return () => { off(); if (io) io.disconnect(); };
  }, []);

  const { value } = useCountUp(target, { decimals, active: shown });

  return (
    <span
      ref={ref}
      className={`stat-huge${shown ? ' counting' : ''}`}
      aria-label={ariaLabel}
    >
      {value}{suffix}
    </span>
  );
}
