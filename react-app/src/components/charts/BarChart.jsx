import { useEffect, useRef, useState } from 'react';
import { whenIntroDone } from '../../hooks/useReveal.jsx';

export default function BarChart({ data, title, chip, alt = false }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  const [drawn, setDrawn] = useState(false);
  const max = Math.max(...data.map((d) => d.v));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let io;
    const off = whenIntroDone(() => {
      io = new IntersectionObserver((ents) => {
        ents.forEach((en) => {
          if (en.isIntersecting) {
            setShown(true);
            setTimeout(() => setDrawn(true), 60);
            io.disconnect();
          }
        });
      }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
      io.observe(el);
    });
    return () => { off(); if (io) io.disconnect(); };
  }, []);

  return (
    <div ref={ref} className={`chart-card reveal${shown ? ' show' : ''}`}>
      <div className="chart-head">
        <span className="chart-title">{title}</span>
        {chip && <span className={`chip${chip.single ? ' single' : ''}`}>{chip.text}</span>}
      </div>
      <div className="bars">
        {data.map((d, i) => {
          const w = drawn ? (d.v / max * 100).toFixed(1) : 0;
          return (
            <div key={i} className={`bar-row${(d.alt ?? alt) ? ' alt' : ''}`}>
              <div className="bar-label">
                <span>{d.k}</span>
                <span className="pct">{d.v}%</span>
              </div>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{ width: `${w}%`, transitionDelay: `${i * 0.08}s` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
