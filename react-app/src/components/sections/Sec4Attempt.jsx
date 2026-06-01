import { Reveal } from '../../hooks/useReveal.jsx';
import BarChart from '../charts/BarChart.jsx';
import DonutChart from '../charts/DonutChart.jsx';
import SplitChart from '../charts/SplitChart.jsx';
import StatHuge from '../charts/StatHuge.jsx';

const tryMethods = [
  { k: '취미활동을 했다', v: 31.1 },
  { k: '일이나 공부를 시작했다', v: 22.0 },
  { k: '병원에서 진단 및 치료를 받았다', v: 15.4 },
  { k: '심리 상담을 받았다', v: 10.2 },
  { k: '관련 지원 기관의 도움을 받았다', v: 9.8 },
  { k: '기타', v: 7.9 },
  { k: '비슷한 상황의 사람들과 만남을 가졌다', v: 3.5 },
];

const failReasons = [
  { k: '별로 효과가 없었다', v: 27.2 },
  { k: '돈이나 시간 등이 부족해서 계속할 수 없었다', v: 26.5 },
  { k: '힘들고 지쳐서 계속할 수 없었다', v: 20.6 },
  { k: '효과가 있었지만 오래가지 않았다', v: 16.9 },
  { k: '효과가 있었지만 다른 이유로 다시 돌아왔다', v: 8.8 },
];

export default function Sec4Attempt() {
  return (
    <section className="section" id="sec4" data-screen-label="04 극복 시도">
      <Reveal className="eyebrow">
        <span className="num">04</span>
        <span className="lbl">은둔 극복 시도</span>
      </Reveal>
      <Reveal as="h2" className="title">많은 이들이 저마다의 방법으로 극복을 시도합니다</Reveal>
      <Reveal as="p" delay={1} className="body">
        은둔과 고립은 '벗어날 의지가 없는 상태'가 아닙니다.<br />
        많은 청년들은 밖으로 나가기 위해 저마다의 방식으로 시도합니다. 그러나 그 시도는 때로 주변의 미숙한 반응과 반복된 실패의 기억 속에서 더 이어지지 못합니다.
      </Reveal>
      <Reveal delay={2} className="quote-block">
        <p className="q">
          "처음엔 제가 뭘 시도한 적도 없다고 생각했어요. 그냥 포기하고 있었다고요. 근데 생각해보니까 한 번은 있었어요. 은둔한 지 2년쯤 됐을 때, 너무 답답해서 '나 이제 나와서 살아보겠다'고 말한 적이 있어요. 저한테는 그게 거의 살려달라는 말이었던 것 같아요. 그런데 돌아온 반응이 너무 안 좋았고, 저는 그대로 주저앉아서 울었어요."
        </p>
        <p className="by">— 당사자 A</p>
      </Reveal>

      <Reveal delay={1} className="chart-card">
        <div className="chart-head">
          <span className="chart-title">은둔·고립에서 벗어나고 싶다고 느낀 적 있다</span>
          <span className="chip single">단일응답</span>
        </div>
        <SplitChart pct={55.7} leftLabel="있다 55.7%" rightLabel="없다 44.3%" />
      </Reveal>
      <DonutChart
        data={tryMethods}
        title="벗어나기 위한 시도 방법"
        chip={{ text: '단일응답 · 100%', single: true }}
        centerLabel="가장 많은 시도"
        centerBig="31.1%"
      />
      <Reveal delay={2} className="copy-line">
        누구는 일과 공부로, 누구는 취미로, 누구는 병원 문을 두드리며 — 저마다의 방식으로 애썼습니다.
      </Reveal>

      <Reveal className="copy-line big">그러나 다시 닫히는 문</Reveal>
      <Reveal delay={1} className="stat-row">
        <StatHuge target={62.8} decimals={1} suffix="%" ariaLabel="62.8퍼센트" />
      </Reveal>
      <Reveal as="p" delay={1} className="body">
        과거에도 고립 생활을 한 적이 있다고 답한 비율입니다. 과반수 이상이 재고립을 겪고 있었습니다.
      </Reveal>
      <BarChart
        data={failReasons}
        title="시도가 실패한 이유"
        chip={{ text: '단일응답 · 100%', single: true }}
        alt
      />
      <Reveal delay={2} className="copy-line no-rule">
        극복을 시도했던 청년 중 <b>64.7%</b>는 그 시도가 오래 이어지지 못했다고 답했습니다.<br />
        이 숫자는 그들이 노력하지 않았다는 뜻이 아니라, 자신에게 맞는 회복의 방법을 아직 찾지 못하고 있다는 신호에 가깝습니다.
      </Reveal>
    </section>
  );
}
