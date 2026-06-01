# 문을 여는 방법 — React 버전

은둔·고립 청년 캠페인 인터랙티브 페이지의 React + Vite 리팩터링.

## 실행

```bash
cd react-app
npm install
npm run dev
```

기본 포트: http://localhost:5173

## 빌드

```bash
npm run build
npm run preview
```

## 구조

```
react-app/
├─ index.html
├─ vite.config.js
├─ package.json
└─ src/
   ├─ main.jsx              # 엔트리 포인트
   ├─ App.jsx               # 전체 레이아웃
   ├─ styles/style.css      # 원본 스타일 그대로
   ├─ hooks/
   │  ├─ useReveal.jsx      # 스크롤 reveal (IntersectionObserver)
   │  ├─ useScrollProgress.js
   │  └─ useCountUp.js
   └─ components/
      ├─ Intro.jsx          # 모래시계 인트로
      ├─ Progress.jsx       # 상단 진행바
      ├─ Replay.jsx
      ├─ sections/          # Sec0~Sec9
      ├─ charts/
      │  ├─ BarChart.jsx
      │  ├─ DonutChart.jsx
      │  ├─ SplitChart.jsx
      │  └─ StatHuge.jsx
      └─ tweaks/
         ├─ TweaksApp.jsx
         ├─ TweaksPanel.jsx
         └─ useTweaks.js
```

## 변환 요약

| 원본 | React 변환 |
| --- | --- |
| `door.js` (모래시계 인트로) | `Intro.jsx` (forwardRef + useImperativeHandle) |
| `charts.js` (Bar/Donut/Split) | `charts/*.jsx` + `useReveal` |
| `charts.js` 카운트업 | `useCountUp.js` + `StatHuge.jsx` |
| `charts.js` 진행바 | `useScrollProgress.js` + `Progress.jsx` |
| `tweaks-panel.jsx` (전역 window) | `tweaks/TweaksPanel.jsx` (모듈 export) |
| `tweaks.jsx` (편집 모드) | `tweaks/TweaksApp.jsx` (FAB 토글) |
| 인라인 `<svg>` 모래시계 | `Intro.jsx` 내부 SVG |
| `data-bars` / `data-donut` 속성 | 컴포넌트 props로 전달 |

## 참고

- 차트 카드 reveal·draw 애니메이션, 모래시계 SVG, 인트로 스킵·다시 보기, Tweaks 패널 동작은 원본과 동일
- 원본 `image-slot.js`(웹 컴포넌트)와 `tweaks-panel.jsx`의 omelette 호스트 연동 코드는 비영리/공익 캠페인 페이지 본 기능에서 직접 사용되지 않아 제외
- 폰트(Pretendard·Nanum Myeongjo·Gowun Batang·Song Myung)는 `style.css`의 `@import`로 그대로 로드
