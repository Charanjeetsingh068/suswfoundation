import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import CtaBand from '../../components/ui/CtaBand';
import Duo from '../../components/ui/Duo';
import PageHead from '../../components/ui/PageHead';
import Panels from '../../components/ui/Panels';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { events } from '../../data/events';
import { photos } from '../../data/photos';
import { site } from '../../data/site';
import { contactLink } from '../../data/topics';
import type { Sport } from '../../types';
import { messageFor, whatsappLink } from '../../utils/whatsapp';

const about: Record<Sport, { photo: typeof photos.runners; more: string; enter: string }> = {
  athletics: { photo: photos.runners, more: 'How a meet runs', enter: 'Enter as an athlete' },
  cricket: { photo: photos.batter, more: 'How a match day runs', enter: 'Enter a team' },
};

export default function Events() {
  const ask = whatsappLink(site.whatsapp, messageFor('/events'));
  const panels = events.map(({ sport, name, summary, venue, enterAs, ageGroups, categories }) => ({
    title: name,
    photo: about[sport].photo,
    text: summary,
    listTitle: 'At a glance',
    list: [
      venue,
      `Entry: ${enterAs}`,
      ageGroups.length ? `${categories.join(' and ')}, ${ageGroups[0]} to ${ageGroups.at(-1)}` : 'Open to local teams',
    ],
    actions: (
      <>
        <Button to={contactLink(sport)}>{about[sport].enter}</Button>
        <Link className="text-link" to={`/${sport}`}>{about[sport].more}</Link>
      </>
    ),
  }));

  return (
    <>
      <Seo />
      <PageHead photo={photos.umpire} title="Upcoming sports events" crumb="Events">
        <p>Athletics meets and cricket tournaments on the Open Ground, Ambala.</p>
      </PageHead>
      <section className="section section--white">
        <div className="wrap">
          <SectionHeading title="Our events">Two kinds of event. Pick the one that is yours.</SectionHeading>
          <Panels label="Our events" panels={panels} />
        </div>
      </section>
      <Duo photo={photos.stand} flip>
        <SectionHeading title="When is the next one?">We tell players and captains directly.</SectionHeading>
        <p>Send us a WhatsApp message with your sport and your village or city. We reply with the date, the ground and the reporting time.</p>
        {ask && <div className="actions"><Button href={ask}>Ask on WhatsApp</Button></div>}
      </Duo>
      <CtaBand title="Pick your sport" text="Run, jump or bring a team. One short message is enough." to="/register" label="Register now" />
    </>
  );
}
