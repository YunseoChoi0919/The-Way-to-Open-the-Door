import { Reveal } from '../../hooks/useReveal.jsx';
import StatHuge from '../charts/StatHuge.jsx';

export default function Sec1Reality() {
  return (
    <section className="section band" id="sec1" data-screen-label="01 현실">
      <Reveal className="eyebrow">
        <span className="num">01</span>
        <span className="lbl">숫자로 보는 현실</span>
      </Reveal>
      <Reveal as="h2" className="title"><em>은둔 고립 청년</em>,<br />드문 일이 아닙니다</Reveal>
      <Reveal delay={1} className="stat-row">
        <StatHuge target={5.2} decimals={1} suffix="%" ariaLabel="전체 청년의 5.2퍼센트" />
      </Reveal>
      <Reveal as="p" delay={1} className="body">
        2024년 「청년의 삶 실태조사」 기준, 전체 청년 중 고립·은둔 청년의 비율입니다. 2022년과 비교하면 <b>2년 만에 약 두 배</b>로 늘었습니다.
      </Reveal>
      <Reveal delay={2} className="copy-line med">
        우리 주변에도, 보이지 않을 뿐 분명히 있습니다.
      </Reveal>
    </section>
  );
}
