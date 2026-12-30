const crown = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
/** A row of round tree tops, uneven but always the same. */
const trees = (step: number, y: number, size: number) =>
  Array.from({ length: Math.ceil(1600 / step) + 1 }, (_, i) => crown(i * step, y + ((i * 7) % 5) * 5, size + ((i * 11) % 7) * 3)).join('');

/** The edge of an open ground: two rows of trees, floodlights and a small pavilion. */
export default function Maidan() {
  return (
    <svg className="maidan" viewBox="0 0 1600 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <circle className="maidan__sun" cx="1010" cy="92" r="58" />
      <path className="maidan__far" d={`${trees(58, 130, 34)}M0 135V200H1600V135Z`} />
      {[480, 1180].map((x) => (
        <g key={x} className="maidan__built">
          <rect x={x - 3} y="40" width="6" height="160" />
          {[0, 1, 2].map((row) => [0, 1, 2, 3].map((lamp) => <rect key={`${row}${lamp}`} x={x - 27 + lamp * 14} y={8 + row * 12} width="11" height="9" />))}
        </g>
      ))}
      <path className="maidan__near" d={`${trees(46, 176, 17)}M0 178V200H1600V178Z`} />
      <path className="maidan__built" d="M640 138H860V148H850V200H836V148H790V200H776V148H724V200H710V148H664V200H650V148H640Z M664 178H836V200H664Z" />
    </svg>
  );
}
