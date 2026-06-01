import { useRef, useState, useCallback } from 'react';
import Intro from './components/Intro.jsx';
import Progress from './components/Progress.jsx';
import Replay from './components/Replay.jsx';
import Sec0Hero from './components/sections/Sec0Hero.jsx';
import Sec1Reality from './components/sections/Sec1Reality.jsx';
import Sec2Definition from './components/sections/Sec2Definition.jsx';
import Sec3Cause from './components/sections/Sec3Cause.jsx';
import Sec4Attempt from './components/sections/Sec4Attempt.jsx';
import Sec7Stigma from './components/sections/Sec7Stigma.jsx';
import Sec8Conclusion from './components/sections/Sec8Conclusion.jsx';
import Sec9Footer from './components/sections/Sec9Footer.jsx';

export default function App() {
  const [revealed, setRevealed] = useState(false);
  const introRef = useRef(null);

  const handleEnter = useCallback(() => setRevealed(true), []);

  const handleReplay = useCallback(() => {
    window.scrollTo(0, 0);
    setRevealed(false);
    setTimeout(() => {
      introRef.current && introRef.current.replay();
    }, 0);
  }, []);

  return (
    <>
      <Intro ref={introRef} onEnter={handleEnter} />
      <Progress />
      <main id="main" className={revealed ? 'revealed' : ''}>
        <Sec0Hero />
        <Sec1Reality />
        <Sec2Definition />
        <Sec3Cause />
        <Sec4Attempt />
        <Sec7Stigma />
        <Sec8Conclusion />
        <Sec9Footer />
      </main>
      <Replay visible={revealed} onClick={handleReplay} />
    </>
  );
}
