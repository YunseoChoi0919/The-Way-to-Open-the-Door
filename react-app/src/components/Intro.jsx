import { useEffect, useRef, useState, forwardRef, useImperativeHandle } from 'react';

const TOP_Y0 = 30, TOP_Y1 = 176, BOT_Y0 = 330, BOT_Y1 = 184;

const Intro = forwardRef(function Intro({ onEnter, introSpeed = 3500 }, ref) {
  const [gone, setGone] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [fade, setFade] = useState(false);

  const sandTopRef = useRef(null);
  const sandBotRef = useRef(null);
  const streamRef = useRef(null);

  const rafRef = useRef(null);
  const startTRef = useRef(null);
  const hourDoneRef = useRef(false);
  const handedOffRef = useRef(false);
  const timersRef = useRef([]);
  const durationRef = useRef(introSpeed);

  useEffect(() => { durationRef.current = introSpeed; }, [introSpeed]);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  const after = (ms, fn) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  };

  const draw = (t) => {
    const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    const topSurf = TOP_Y0 + (TOP_Y1 - TOP_Y0) * e;
    const sandTop = sandTopRef.current;
    if (sandTop) {
      sandTop.setAttribute('y', topSurf);
      sandTop.setAttribute('height', Math.max(0, (TOP_Y1 - topSurf) + 2));
    }
    const botSurf = BOT_Y0 + (BOT_Y1 - BOT_Y0) * e;
    const sandBot = sandBotRef.current;
    if (sandBot) {
      sandBot.setAttribute('y', botSurf);
      sandBot.setAttribute('height', Math.max(0, (BOT_Y0 - botSurf) + 2));
    }
    const stream = streamRef.current;
    if (stream) {
      if (t > 0.01 && t < 0.99) {
        stream.setAttribute('opacity', 1);
        stream.setAttribute('y', TOP_Y1);
        stream.setAttribute('height', Math.max(0, botSurf - TOP_Y1));
      } else {
        stream.setAttribute('opacity', 0);
      }
    }
  };

  const handoff = () => {
    if (handedOffRef.current) return;
    handedOffRef.current = true;
    clearTimers();
    setGone(true);
    document.body.classList.remove('intro-active');
    onEnter && onEnter();
    window.__introdone = true;
    window.dispatchEvent(new Event('introdone'));
    setTimeout(() => setHidden(true), 950);
  };

  const finishHour = () => {
    if (hourDoneRef.current) return;
    hourDoneRef.current = true;
    cancelAnimationFrame(rafRef.current);
    draw(1);
    setFade(true);
    after(700, handoff);
  };

  const tick = (ts) => {
    if (startTRef.current == null) startTRef.current = ts;
    const t = Math.min(1, (ts - startTRef.current) / durationRef.current);
    draw(t);
    if (t < 1) {
      rafRef.current = requestAnimationFrame(tick);
    } else {
      finishHour();
    }
  };

  const startHour = () => {
    hourDoneRef.current = false;
    handedOffRef.current = false;
    startTRef.current = null;
    clearTimers();
    setFade(false);
    setGone(false);
    setHidden(false);
    window.__introdone = false;
    document.body.classList.add('intro-active');
    draw(0);
    rafRef.current = requestAnimationFrame(tick);
  };

  const skip = () => {
    if (handedOffRef.current) return;
    if (!hourDoneRef.current) {
      finishHour();
      return;
    }
    handoff();
  };

  useImperativeHandle(ref, () => ({ replay: startHour }));

  useEffect(() => {
    document.body.classList.add('intro-active');
    startHour();
    return () => {
      cancelAnimationFrame(rafRef.current);
      clearTimers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (hidden) return null;

  return (
    <div
      id="intro"
      className={gone ? 'gone' : ''}
      style={{ display: 'flex' }}
      onClick={skip}
    >
      <button id="skipIntro" onClick={(e) => { e.stopPropagation(); skip(); }}>
        건너뛰기 →
      </button>

      <div id="hourStage" className={fade ? 'fade' : ''}>
        <svg id="hourglass" viewBox="0 0 220 380" xmlns="http://www.w3.org/2000/svg" aria-label="모래시계">
          <defs>
            <clipPath id="clipTop"><path d="M52,30 L168,30 L114,176 L106,176 Z" /></clipPath>
            <clipPath id="clipBot"><path d="M106,184 L114,184 L168,330 L52,330 Z" /></clipPath>
            <linearGradient id="woodGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--wood-lt)" />
              <stop offset="100%" stopColor="var(--wood-dk)" />
            </linearGradient>
          </defs>
          <ellipse cx="110" cy="362" rx="78" ry="5" fill="rgba(0,0,0,.42)" />
          <rect x="30" y="10" width="160" height="20" rx="7" fill="url(#woodGrad)" stroke="var(--wood-dk)" strokeWidth="0.8" />
          <rect x="30" y="330" width="160" height="20" rx="7" fill="url(#woodGrad)" stroke="var(--wood-dk)" strokeWidth="0.8" />
          <rect className="frame-wood" x="42" y="28" width="8" height="304" rx="4" />
          <rect className="frame-wood" x="170" y="28" width="8" height="304" rx="4" />
          <path className="glass-body" d="M52,30 L168,30 L114,176 L106,176 Z" />
          <path className="glass-body" d="M106,184 L114,184 L168,330 L52,330 Z" />
          <g clipPath="url(#clipTop)">
            <rect ref={sandTopRef} id="sandTop" x="40" y="30" width="140" height="146" />
          </g>
          <g clipPath="url(#clipBot)">
            <rect ref={sandBotRef} id="sandBottom" x="40" y="330" width="140" height="0" />
          </g>
          <rect ref={streamRef} id="sandStream" x="109" y="176" width="2" height="0" opacity="0" />
          <path d="M62 36 L108 168" stroke="rgba(255,255,255,.14)" strokeWidth="1.2" strokeLinecap="round" fill="none" />
          <path d="M62 324 L108 192" stroke="rgba(255,255,255,.10)" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        </svg>
        <div>
          <div className="intro-cap">모래가 다 내려갈 때까지</div>
          <div className="intro-sub">기다리는 중</div>
        </div>
      </div>
    </div>
  );
});

export default Intro;
