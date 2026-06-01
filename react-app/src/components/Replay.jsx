export default function Replay({ visible, onClick }) {
  return (
    <button
      id="replay"
      onClick={onClick}
      style={visible ? { display: 'inline-flex', alignItems: 'center', gap: 7 } : { display: 'none' }}
    >
      ↺ 인트로 다시 보기
    </button>
  );
}
