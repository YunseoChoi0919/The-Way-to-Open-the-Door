import { useScrollProgress } from '../hooks/useScrollProgress.js';

export default function Progress() {
  const pct = useScrollProgress();
  return <div id="progress" style={{ width: `${pct}%` }} />;
}
