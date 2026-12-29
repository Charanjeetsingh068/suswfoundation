import { silhouettes } from './silhouettes';

interface Props {
  who: keyof typeof silhouettes;
  /** Outlines left behind, like a photo-finish strip. */
  echoes?: number;
  className?: string;
}

/** A runner from the foundation emblem, always running to the right. */
export default function Runner({ who, echoes = 0, className = '' }: Props) {
  const { width, height, d } = silhouettes[who];
  const gap = 150;
  const flip = who === 'woman' ? `translate(${width} 0) scale(-1 1)` : undefined;
  return (
    <svg className={`runner ${className}`} viewBox={`${-echoes * gap} 0 ${width + echoes * gap} ${height}`} aria-hidden="true">
      {Array.from({ length: echoes }, (_, i) => (
        <g key={i} className="runner__echo" opacity={(i + 1) / (echoes + 1)} transform={`translate(${-(echoes - i) * gap} 0)`}>
          <path d={d} transform={flip} />
        </g>
      ))}
      <path className="runner__body" d={d} transform={flip} />
    </svg>
  );
}
