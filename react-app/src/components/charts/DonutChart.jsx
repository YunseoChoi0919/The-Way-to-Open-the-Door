import { useEffect, useRef, useState } from 'react';
import { whenIntroDone } from '../../hooks/useReveal.jsx';

const PALETTE = [
  'var(--point-deep)',
  'var(--point)',
  'var(--wood)',
  'var(--wood-lt)',
  'var(--sand-dk)',
  'var(--ink-faint)',
  'var(--line-2)',
];

export default function DonutChart({ data, title, chip, centerLabel, centerBig }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  const [drawn, setDrawn] = useState(false);

  const R = 72;
  const C = 2 * Math.PI * R;
  const cx = 90;
  const cy = 90;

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

  let acc = 0;
  const segs = data.map((d, i) => {
    const frac = d.v / 100;
    const len = C * frac;
    const offset = -C * acc;
    acc += frac;
    return { ...d, len, offset, color: PALETTE[i % PALETTE.length] };
  });

  return (
    <div ref={ref} className={`chart-card reveal${shown ? ' show' : ''}`}>
      <div className="chart-head">
        <span className="chart-title">{title}</span>
        {chip && <span className={`chip${chip.single ? ' single' : ''}`}>{chip.text}</span>}
      </div>
      <div className="donut-wrap">
        <div className="donut">
          <svg width="180" height="180" viewBox="0 0 180 180">
            {segs.map((s, i) => (
              <circle
                key={i}
                className="seg"
                cx={cx}
                cy={cy}
                r={R}
                stroke={s.color}
                strokeDasharray={drawn ? `${s.len} ${C}` : `0 ${C}`}
                strokeDashoffset={s.offset}
                style={{ transitionDelay: `${i * 0.13}s` }}
              />
            ))}
          </svg>
          {(centerBig || centerLabel) && (
            <div className="center">
              {centerBig && <span className="big">{centerBig}</span>}
              {centerLabel && <span className="lbl">{centerLabel}</span>}
            </div>
          )}
        </div>
        <div className="legend">
          {segs.map((s, i) => (
            <div key={i} className="li">
              <span className="sw" style={{ background: s.color }} />
              <span>{s.k}</span>
              <span className="lpct">{s.v}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
