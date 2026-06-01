import { Reveal } from '../../hooks/useReveal.jsx';

export default function Sec8Conclusion() {
  return (
    <section className="section" id="sec8" data-screen-label="06 결론">
      <Reveal className="eyebrow">
        <span className="num">06</span>
        <span className="lbl">우리가 하고 싶었던 말</span>
      </Reveal>
      <Reveal as="svg" className="mini-hour" viewBox="0 0 64 96" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="6" y="2" width="52" height="7" rx="2.5" fill="var(--wood)" />
        <rect x="6" y="87" width="52" height="7" rx="2.5" fill="var(--wood)" />
        <rect x="10" y="9" width="2.4" height="78" rx="1.2" fill="var(--wood-dk)" opacity="0.45" />
        <rect x="51.6" y="9" width="2.4" height="78" rx="1.2" fill="var(--wood-dk)" opacity="0.45" />
        <path d="M14 11 L50 11 L33 47 L31 47 Z" fill="none" stroke="var(--wood-dk)" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M31 49 L33 49 L50 85 L14 85 Z" fill="none" stroke="var(--wood-dk)" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M31 49 L33 49 L48.6 84 L15.4 84 Z" fill="var(--point)" />
        <path d="M28 41 L36 41 L33 47 L31 47 Z" fill="var(--point)" opacity="0.55" />
      </Reveal>
      <Reveal as="p" className="concl-lead-q">
        그렇다면 우리는 은둔·고립 청년의 곁에서 <em>어떤 태도</em>를 가져야 할까요?
      </Reveal>
      <div className="concl">
        <Reveal as="p" delay={1} className="lead">
          우리는 언제부터인가 계속해서 쓸모를 증명해야 한다고 배워왔습니다.<br />
          잘 버티는 사람, 빨리 일어나는 사람, 다시 사회로 돌아가는 사람만이 괜찮은 사람처럼 여겨지는 동안, 누군가의 멈춤은 쉽게 '나약함'으로 읽혔습니다.
        </Reveal>
        <Reveal as="p" delay={1}>
          하지만 은둔과 고립은 멀리 있는 이야기가 아닙니다.<br />
          어쩌면 우리 곁의 누군가가, 혹은 언젠가의 우리가, 문 앞에서 오래 멈춰 있었을지도 모릅니다.
        </Reveal>
        <Reveal as="p" delay={2}>
          그때 필요한 것은 문을 억지로 여는 일이 아닙니다.<br />
          왜 아직 나오지 못하냐고 묻는 일도 아닙니다.<br />
          그 사람이 다시 움직일 수 있을 만큼의 시간을 인정하고, 그 시간이 아무것도 아닌 시간이 아니라고 믿어주는 태도입니다.
        </Reveal>
        <Reveal as="p" delay={2}>
          극복에는 정해진 공식이 없습니다.<br />
          〈문을 여는 방법〉이라는 설명서를 아무리 따라 해도 문이 열리지 않았던 것처럼요.
        </Reveal>
        <Reveal as="p" delay={2} className="turn">
          문은 우연히 발견한 모래시계를 뒤집었을 때 비로소 열렸습니다.
        </Reveal>
        <Reveal as="p" delay={3}>
          회복도 그렇게 찾아올 때가 있습니다.<br />
          언제 시작될지, 어디서 시작될지 정확히 알 수는 없습니다.<br />
          다만 모래시계가 흐르기 위해서는, 누군가 그것을 알아보고 뒤집어야 합니다.
        </Reveal>
        <Reveal as="p" delay={3}>
          우리가 해야 할 일은 문을 계속 두드리는 것만이 아닙니다.<br />
          그 앞에 머물러 있던 시간을 이해하려 애쓰는 것.<br />
          그가 다시 움직일 수 있는 순간을 놓치지 않도록 곁에서 준비하고 있는 것.<br />
          그렇게 기다리는 일 역시, 하나의 도움이 될 수 있습니다.
        </Reveal>
      </div>
    </section>
  );
}
