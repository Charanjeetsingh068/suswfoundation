import { images } from '../../data/images';
import Ball from './Ball';
import Jersey from './Jersey';
import Runner from './Runner';
import Stopwatch from './Stopwatch';
import TrackPlan from './TrackPlan';
import Wicket from './Wicket';

export type Art = 'runner' | 'cricket' | 'portrait' | 'track' | 'relay' | 'watch' | 'jersey' | 'camera' | 'pin';

/** The large picture at the top of each page. */
export default function HeadArt({ art }: { art: Art }) {
  const { udhamSingh } = images;
  switch (art) {
    case 'runner':
      return <Runner who="man" echoes={4} />;
    case 'cricket':
      return <div className="art-cricket"><Wicket /><Ball /></div>;
    case 'portrait':
      return (
        <figure className="head-photo">
          <img src={udhamSingh.src} width={udhamSingh.width} height={udhamSingh.height} alt={udhamSingh.alt} />
          <figcaption>Photo: Punjab State Archives</figcaption>
        </figure>
      );
    case 'track':
      return <TrackPlan />;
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
