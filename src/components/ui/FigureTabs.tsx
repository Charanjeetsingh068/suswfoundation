import type { CSSProperties } from 'react';
import Ball from '../drawings/Ball';
import Runner from '../drawings/Runner';
import Wicket from '../drawings/Wicket';

/** The light mast of the footer drawing. */
const Mast = () => (
  <svg viewBox="0 0 60 120" aria-hidden="true">
    <path d="M27 40h6v80h-6z" />
    {[0, 1, 2].flatMap((x) => [0, 1].map((y) => <path key={`${x}${y}`} d={`M${3 + x * 19} ${2 + y * 20}h16v17h-16z`} />))}
  </svg>
);

const figures: Record<string, JSX.Element> = {
  All: <><Runner who="woman" /><Ball /></>,
  Athletics: <Runner who="man" />,
  Cricket: <Wicket />,
  Ground: <Mast />,
  Foundation: <Mast />,
};

interface Props {
  tabs: { name: string; count: number }[];
  picked: string;
  onPick: (name: string) => void;
}

/** A filter: a figure for each subject stands on one ground line. The kesari mark slides under the one that is open. */
export default function FigureTabs({ tabs, picked, onPick }: Props) {
  const at = tabs.findIndex(({ name }) => name === picked);
  return (
    <div className="fig-tabs" role="group" aria-label="Show" style={{ '--at': at, '--tabs': tabs.length } as CSSProperties}>
      {tabs.map(({ name, count }) => (
        <button key={name} type="button" aria-pressed={name === picked} onClick={() => onPick(name)}>
          <span className="fig-tabs__figure" aria-hidden="true">{figures[name]}</span>
          <b>{name}</b> <span className="fig-tabs__count">{count}</span>
        </button>
      ))}
      <i className="fig-tabs__mark" aria-hidden="true" />
    </div>
  );
}
