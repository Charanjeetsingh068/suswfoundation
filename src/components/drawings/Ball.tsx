/** Cricket ball with its stitched seam. */
export default function Ball({ className = '' }: { className?: string }) {
  const stitches = Array.from({ length: 13 }, (_, i) => i);
  return (
    <svg className={`ball ${className}`} viewBox="0 0 400 400" aria-hidden="true">
      <circle className="ball__leather" cx="200" cy="200" r="192" />
      <g className="ball__seam">
        <path d="M158 13 Q232 200 158 387" />
        <path d="M242 13 Q316 200 242 387" />
        {stitches.map((i) => {
          const y = 38 + i * 27;
          const bend = 37 * (1 - ((y - 200) / 187) ** 2);
          return (
            <g key={i}>
              <path d={`M${146 + bend} ${y - 8} l-26 12`} />
              <path d={`M${254 + bend} ${y - 8} l26 12`} />
            </g>
          );
        })}
      </g>
      <path className="ball__light" d="M52 150 A158 158 0 0 1 110 70" />
    </svg>
  );
}
