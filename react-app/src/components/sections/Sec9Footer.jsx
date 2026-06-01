import { Reveal } from '../../hooks/useReveal.jsx';

export default function Sec9Footer() {
  return (
    <section className="section section--wide" id="sec9" data-screen-label="07 안내">
      <Reveal className="org-mark">
        <div className="glyph" />
        <div className="name">
          문을 여는 방법<small>은둔·고립 청년과 함께</small>
        </div>
      </Reveal>
      <Reveal className="eyebrow">
        <span className="num">07</span>
        <span className="lbl">닫는 말</span>
      </Reveal>
      <Reveal as="h2" className="title">문은, 함께 기다릴 때 열립니다</Reveal>
      <div className="info-grid">
        <Reveal delay={1} className="info-card">
          <div className="k">작품 소개</div>
          <div className="v">
            〈문을 여는 방법〉은 은둔·고립 청년이 머무는 시간을 모래시계와 문이라는 장치로 풀어낸 인터랙티브 작품입니다. 관람은 첫 화면의 문을 여는 것으로 시작됩니다.
          </div>
        </Reveal>
        <Reveal delay={1} className="info-card">
          <div className="k">도움이 필요하다면</div>
          <div className="v">
            혼자 견디지 않아도 됩니다.<br />
            · 정신건강 위기상담 <b>1577-0199</b> (24시간)<br />
            · 보건복지상담센터 <b>129</b><br />
            <a href="https://www.129.go.kr" target="_blank" rel="noopener noreferrer">
              상담 안내 바로가기 →
            </a>
          </div>
        </Reveal>
        <Reveal delay={2} className="info-card">
          <div className="k">제작</div>
          <div className="v">
            기획·제작 〈문을 여는 방법〉 팀. 전시명·일정·주최 등 세부 정보는 별도 안내됩니다.
          </div>
        </Reveal>
      </div>
      <Reveal delay={2} className="cta-row">
        <a className="btn btn-primary" href="#sec0">처음으로 돌아가기</a>
        <a className="btn btn-ghost" href="#">함께하기 / 후원 안내</a>
      </Reveal>
      <Reveal as="p" delay={2} className="src-note">
        데이터 출처: 한국보건사회연구원 「청년의 고립·은둔 실태조사」, 국무조정실 「청년의 삶 실태조사」(2022·2024), 서울시 「고립·은둔 청년 실태조사」(2022). 비율 수치는 서울시 조사 고립·은둔군(n=486) 기준입니다.
      </Reveal>
    </section>
  );
}
