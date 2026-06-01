import { Reveal } from '../../hooks/useReveal.jsx';
import BarChart from '../charts/BarChart.jsx';

const causes = [
  { k: '실직하거나 취업에 어려움을 겪어서', v: 45.5 },
  { k: '심리적·정신적 어려움(우울·불안·공황·대인기피 등)', v: 40.9 },
  { k: '인간관계를 맺는 것이 어려워서', v: 40.3 },
  { k: '집 밖에 나가는 것이 귀찮아서', v: 39.9 },
  { k: '학교·사회생활이 어렵거나 무의미해서', v: 30.7 },
  { k: '따돌림·괴롭힘·폭력 등을 경험해서', v: 21.0 },
  { k: '학업 중단 혹은 진학 실패로 인해', v: 19.5 },
  { k: '가족과 갈등이 있어서', v: 19.3 },
  { k: '가정 문제(가정폭력·학대·이혼 등)로 인해', v: 16.3 },
  { k: '신체적 질병·지병 때문에', v: 11.7 },
  { k: '기타', v: 2.7 },
];

export default function Sec3Cause() {
  return (
    <section className="section band" id="sec3" data-screen-label="03 원인">
      <Reveal className="eyebrow">
        <span className="num">03</span>
        <span className="lbl">왜 멈추게 되었나</span>
      </Reveal>
      <Reveal as="h2" className="title">
        은둔은 한 가지 이유로 시작되지 않습니다.
      </Reveal>
      <Reveal as="p" delay={1} className="note" style={{ marginBottom: 8 }}>
        ※ 이하 03·04의 비율 수치는 서울시 「고립·은둔 청년 실태조사」의 고립·은둔군(486명)을 대상으로 한 조사 결과입니다.
      </Reveal>
      <BarChart
        data={causes}
        title="고립·은둔 계기"
        chip={{ text: '복수응답 · 486명 · 1인당 평균 약 2.9개' }}
      />
      <Reveal delay={2} className="copy-line">
        마음의 어려움, 관계의 단절, 사회에서의 실패 경험이 겹치며 은둔은 점점 깊어질 수 있습니다.
      </Reveal>
    </section>
  );
}
