/** Stopwatch before the race: the hand is at zero. */
export default function Stopwatch() {
  return (
    <svg className="stopwatch" viewBox="0 0 400 460" aria-hidden="true">
      <path className="stopwatch__line" d="M170 20 H230 M200 20 V70 M318 118 L346 90" />
      <circle className="stopwatch__line" cx="200" cy="255" r="185" />
      {Array.from({ length: 60 }, (_, i) => (
        <line key={i} className="stopwatch__tick" x1="200" x2="200" y1="86" y2={i % 5 ? 98 : 116} transform={`rotate(${i * 6} 200 255)`} />
      ))}
      <path className="stopwatch__hand" d="M200 290 V110" data-spin="300" />
      <circle className="stopwatch__hub" cx="200" cy="255" r="14" />
      <text x="200" y="352">0:00</text>
    </svg>
  );
}
