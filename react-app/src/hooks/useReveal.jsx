import { useEffect, useRef, useState } from 'react';

export function whenIntroDone(cb) {
  if (typeof window === 'undefined') return () => {};
  if (window.__introdone) { cb(); return () => {}; }
  const onDone = () => {
    window.removeEventListener('introdone', onDone);
    cb();
  };
  window.addEventListener('introdone', onDone);
  return () => window.removeEventListener('introdone', onDone);
}

export function useReveal(options = { threshold: 0.18, rootMargin: '0px 0px -6% 0px' }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;
    let io;
    const off = whenIntroDone(() => {
      io = new IntersectionObserver((ents) => {
        ents.forEach((en) => {
          if (en.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        });
      }, options);
      io.observe(el);
    });
    return () => {
      off();
      if (io) io.disconnect();
    };
  }, [shown]);

  return [ref, shown];
}

export function Reveal({ children, delay = 0, className = '', as: As = 'div', ...rest }) {
  const [ref, shown] = useReveal();
  const cls = ['reveal', delay ? `d${delay}` : '', shown ? 'show' : '', className]
    .filter(Boolean).join(' ');
  return <As ref={ref} className={cls} {...rest}>{children}</As>;
}
