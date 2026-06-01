import { useEffect } from 'react';
import { useTweaks } from './useTweaks.js';
import {
  TweaksPanel,
  TweakSection,
  TweakRadio,
  TweakSlider,
  TweakButton,
} from './TweaksPanel.jsx';

const TWEAK_DEFAULTS = {
  point: '앰버(빛)',
  tone: '따뜻하게',
  serif: '나눔명조',
  door: '원목',
  introSpeed: 3500,
};

const POINT_MAP = {
  '앰버(빛)': '',
  '초록(성장)': 'green',
  '블루(고요)': 'blue',
  '테라코타': 'terracotta',
  '보라(존엄)': 'violet',
};
const SERIF_MAP = { '나눔명조': '', '고운바탕': 'gowun', '송명': 'song' };
const DOOR_MAP = { '원목': '', '화이트': 'white', '유리·빛': 'glass' };

export default function TweaksApp({ onReplayIntro, onSpeedChange }) {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  useEffect(() => {
    document.body.dataset.point = POINT_MAP[t.point] || '';
  }, [t.point]);
  useEffect(() => {
    document.body.dataset.tone = t.tone === '차분하게' ? 'cool' : '';
  }, [t.tone]);
  useEffect(() => {
    document.body.dataset.serif = SERIF_MAP[t.serif] || '';
  }, [t.serif]);
  useEffect(() => {
    document.body.dataset.door = DOOR_MAP[t.door] || '';
  }, [t.door]);
  useEffect(() => {
    onSpeedChange && onSpeedChange(t.introSpeed);
  }, [t.introSpeed, onSpeedChange]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="희망의 포인트 색" />
      <TweakRadio
        label="포인트 색"
        value={t.point}
        options={['앰버(빛)', '초록(성장)', '블루(고요)', '테라코타', '보라(존엄)']}
        onChange={(v) => setTweak('point', v)}
      />

      <TweakSection label="배경 톤" />
      <TweakRadio
        label="전체 톤"
        value={t.tone}
        options={['따뜻하게', '차분하게']}
        onChange={(v) => setTweak('tone', v)}
      />

      <TweakSection label="제목 글꼴 (명조)" />
      <TweakRadio
        label="제목 서체"
        value={t.serif}
        options={['나눔명조', '고운바탕', '송명']}
        onChange={(v) => setTweak('serif', v)}
      />

      <TweakSection label="문 스타일" />
      <TweakRadio
        label="문 표현"
        value={t.door}
        options={['원목', '화이트', '유리·빛']}
        onChange={(v) => setTweak('door', v)}
      />

      <TweakSection label="인트로 (모래시계 · 문)" />
      <TweakSlider
        label="모래 떨어지는 시간"
        value={t.introSpeed}
        min={2500}
        max={9000}
        step={500}
        unit="ms"
        onChange={(v) => setTweak('introSpeed', v)}
      />
      <TweakButton label="인트로 다시 보기" onClick={() => onReplayIntro && onReplayIntro()} />
    </TweaksPanel>
  );
}
