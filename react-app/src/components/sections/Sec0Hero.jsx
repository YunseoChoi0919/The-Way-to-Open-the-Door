import { Reveal } from '../../hooks/useReveal.jsx';

export default function Sec0Hero() {
  return (
    <section className="section" id="sec0" data-screen-label="00 진입">
      <Reveal className="hero-kicker">문을 여는 방법</Reveal>
      <Reveal delay={1} className="hero-copy">
        어떤 문은,<br />
        <span className="em">아주 오랫동안</span> 열리지 않고 있습니다.
      </Reveal>
      <Reveal delay={2} className="scroll-cue">
        ↓ 스크롤하며 진행해보세요.
      </Reveal>
    </section>
  );
}
