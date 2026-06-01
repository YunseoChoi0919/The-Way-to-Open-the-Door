import { useEffect, useRef, useState } from 'react';
import { whenIntroDone } from '../../hooks/useReveal.jsx';

export default function SplitChart({ pct, leftLabel, rightLabel }) {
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

  return (
    <div ref={ref} className={`split reveal${shown ? ' show' : ''}`}>
      <div className="a" style={{ width: shown ? `${pct}%` : '0%' }}>{leftLabel}</div>
      <div className="b">{rightLabel}</div>
    </div>
  );
}
