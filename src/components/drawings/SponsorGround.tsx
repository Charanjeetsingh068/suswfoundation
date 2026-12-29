export const spots = ['Title', 'Associate', 'Jersey', 'Boundary', 'Match'] as const;
type Spot = (typeof spots)[number];

/** The ground on event day. The picked place is painted; the others are outlines. */
export default function SponsorGround({ picked }: { picked: string }) {
  const spot = (name: Spot) => `spot${picked === name ? ' is-on' : ''}`;
  return (
    <svg className="places-map" viewBox="0 0 800 600" role="img" aria-label={`Drawing of the ground with the ${picked} sponsor's place marked`}>
      <path className="places-map__pole" d="M60 40 V430 M740 40 V430" />
      <g className={spot('Title')}>
        <rect x="60" y="40" width="680" height="96" />
        <text x="400" y="106" className="spot__big">{picked === 'Title' ? 'YOUR NAME CUP' : 'EVENT NAME'}</text>
      </g>
      <g className={spot('Associate')}>
        <rect x="490" y="136" width="250" height="52" />
        <text x="615" y="171">{picked === 'Associate' ? 'WITH YOUR NAME' : 'WITH'}</text>
      </g>
      <g className={spot('Jersey')}>
        <path d="M350 205 L278 240 L256 312 L309 330 L321 300 V470 H479 V300 L491 330 L544 312 L522 240 L450 205 Q400 242 350 205 Z" />
        <text x="400" y="304">{picked === 'Jersey' ? 'YOUR LOGO' : 'LOGO'}</text>
        <text x="400" y="430" className="spot__huge">11</text>
      </g>
      <g className={spot('Match')}>
        <rect x="80" y="250" width="150" height="180" />
        <text x="155" y="300">{picked === 'Match' ? 'YOUR' : 'ONE'}</text>
        <text x="155" y="346">{picked === 'Match' ? 'MATCH' : 'MATCH'}</text>
        <path d="M100 372 H210 M100 400 H210" />
      </g>
      <g className={spot('Boundary')}>
        <path d="M0 500 H800 V580 H0 Z M266 500 V580 M534 500 V580" />
        {[133, 400, 667].map((x) => <text key={x} x={x} y="553">{picked === 'Boundary' ? 'YOUR NAME' : 'BOARD'}</text>)}
      </g>
    </svg>
  );
}
