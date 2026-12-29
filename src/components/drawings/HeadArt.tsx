import { images } from '../../data/images';
import Ball from './Ball';
import Jersey from './Jersey';
import Runner from './Runner';
import Stopwatch from './Stopwatch';
import Wicket from './Wicket';

export type Art = 'runner' | 'cricket' | 'portrait' | 'dates' | 'relay' | 'watch' | 'jersey' | 'camera' | 'pin';

/** The large picture at the top of each page. */
export default function HeadArt({ art }: { art: Art }) {
  const { portrait } = images;
  switch (art) {
    case 'runner':
      return <Runner who="man" echoes={4} />;
    case 'cricket':
      return <div className="art-cricket"><Wicket /><Ball /></div>;
    case 'portrait':
      return <img src={portrait.src} width={portrait.width} height={portrait.height} alt={portrait.alt} />;
    case 'dates':
      return <svg className="art-dates" viewBox="0 0 560 420" aria-hidden="true"><text x="0" y="300">26</text><text x="250" y="396">27</text></svg>;
    case 'relay':
      return <div className="art-relay"><Runner who="woman" echoes={1} /><Runner who="man" echoes={1} /></div>;
    case 'watch':
      return <Stopwatch />;
    case 'jersey':
      return <Jersey />;
    case 'camera':
      return (
        <div className="art-camera">
          <Runner who="woman" echoes={2} />
          <svg viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
            <path d="M4 60 V4 H70 M330 4 H396 V60 M396 240 V296 H330 M70 296 H4 V240" />
          </svg>
        </div>
      );
    case 'pin':
      return (
        <div className="art-pin">
          <svg viewBox="0 0 360 460" aria-hidden="true"><path d="M180 6 A172 172 0 0 1 352 178 C352 300 180 454 180 454 C180 454 8 300 8 178 A172 172 0 0 1 180 6 Z" /><circle cx="180" cy="178" r="66" /></svg>
        </div>
      );
  }
}
