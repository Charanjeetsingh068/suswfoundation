import type { ReactNode } from 'react';
import HeadArt from './HeadArt';
import Jersey from './Jersey';
import KitBag from './KitBag';
import Runner from './Runner';
import Stopwatch from './Stopwatch';

const art: Record<string, ReactNode> = {
  competitions: <HeadArt art="cricket" />,
  coaching: <Stopwatch />,
  'player-support': <Jersey />,
  'injury-care': <KitBag />,
  inclusion: <div className="art-relay"><Runner who="woman" /><Runner who="man" /></div>,
  community: <HeadArt art="pin" />,
};

/** The drawing that stands for a service. */
export default function ServiceArt({ slug }: { slug: string }) {
  return <>{art[slug]}</>;
}
