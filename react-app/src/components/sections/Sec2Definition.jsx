import { Reveal } from '../../hooks/useReveal.jsx';

export default function Sec2Definition() {
  return (
    <section className="section" id="sec2" data-screen-label="02 정의">
      <Reveal className="eyebrow">
        <span className="num">02</span>
        <span className="lbl">은둔·고립 청년이란</span>
      </Reveal>
      <Reveal as="h2" className="title">
        단순히 '밖을 나가지 않는 사람'이 아닙니다
      </Reveal>
      <Reveal as="p" delay={1} className="body">
        한국보건사회연구원이 조사한 「청년의 고립·은둔 실태조사」에 따르면 은둔 고립 청년은
        1) 타인과 유의미한 사회적 관계가 부족하고,
        2) 사회 활동이 현저히 줄어 취약하지만,
        3) 도움을 받을 지지체계마저 없는 청년을 말합니다.
      </Reveal>
      <Reveal delay={2} className="tbl-wrap">
        <table className="tbl">
          <thead>
            <tr>
              <th>구분</th>
              <th>경제활동 지표</th>
              <th>사회관계 지표</th>
              <th>외출 지표</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>니트 청년</td>
              <td className="yes">경제활동 없음</td>
              <td className="no">미고려</td>
              <td className="no">미고려</td>
            </tr>
            <tr>
              <td>고립 청년</td>
              <td className="no">미고려</td>
              <td className="yes">사회 관계자본 부족·결핍</td>
              <td className="yes">외출 낮거나 없음</td>
            </tr>
            <tr>
              <td>은둔 청년</td>
              <td className="no">미고려</td>
              <td className="yes">사회 관계자본 결핍</td>
              <td className="yes">외출 없음</td>
            </tr>
          </tbody>
        </table>
      </Reveal>
      <Reveal delay={2} className="copy-line">
        은둔·고립은 일을 하지 않거나 외출을 하지 않는 것이 아닙니다.{' '}
        <b>'관계와 지지가 끊긴 상태'</b>입니다.
      </Reveal>
    </section>
  );
}
