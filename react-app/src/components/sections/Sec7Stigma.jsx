import { Reveal } from '../../hooks/useReveal.jsx';

const comments = [
  '징징거릴 시간에 좀 나가라. 뭘 해주길 바라지 말고 좀 해라. 하고 싶은 거 하지 말고 해야 될 것부터 해라.',
  '힘든 건 안 하려고 하고, 상처받으면… 회복탄력성이 없으니까.',
  '\'내 자식 건드리지 마\'로 키운 부모들의 업보죠.',
];

export default function Sec7Stigma() {
  return (
    <section className="section band-3" id="sec7" data-screen-label="05 시선">
      <Reveal className="eyebrow">
        <span className="num">05</span>
        <span className="lbl">은둔·고립 청년에 대한 사회적 시선</span>
      </Reveal>
      <Reveal as="h2" className="title">
        우리는 무심코 그 고통을 '나약함'으로 읽어온 건 아닐까요?
      </Reveal>
      <Reveal as="p" delay={1} className="yt-caption">
        실제 보도 영상에 달린 반응을 바탕으로 재구성한 예시입니다. 누군가의 멈춤은 이렇게 손쉽게 '게으름'으로 치부됩니다.
      </Reveal>
      <Reveal delay={1} className="yt-clip">
        <div className="yt-head">
          <span className="yt-badge">
            <span className="tri" />영상 댓글
          </span>
          <div className="yt-info">
            <div className="yt-title">'쉬었음'이 은둔으로… 청년 고립의 대가 연 5조 원 이상</div>
            <div className="yt-meta">EBS뉴스 · 2026.02.06</div>
          </div>
        </div>
        <ul className="yt-comments">
          {comments.map((text, i) => (
            <li key={i} className="yt-c">
              <span className="yt-av" />
              <p className="yt-text">{text}</p>
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal delay={2} className="quote-block">
        <p className="q">
          "주변에서 그런 말을 많이 들었어요. '의지가 나약해서'라고. '다른 사람도 힘든데 네가 못 나오는 게 말이 되냐' 하면서 몰아가는 게 있었어요. 방 안에 들어가 있으면 '잘 다니던 회사 왜 그만뒀냐'는 말을 들었습니다."
        </p>
        <p className="by">— 당사자 B</p>
      </Reveal>
      <Reveal delay={2} className="quote-block">
        <p className="q">
          "은둔·고립 당사자는 모두가 절뚝거리며 뛰고 있는 트랙 위에서, 아예 주저앉아 버린 사람입니다. 다들 여유가 없으니까 '나도 힘든데 너는 왜?'라는 생각을 하게 되는 것 같아요."
        </p>
        <p className="by">— 안무서운회사 유승규 대표</p>
      </Reveal>
      <Reveal as="p" delay={2} className="big-statement">
        이들에게 당장 필요한 건<br />
        스펙도, 일자리도, 능력도 아닙니다.<br />
        <em>회복에 필요한 시간</em>입니다.
      </Reveal>
    </section>
  );
}
