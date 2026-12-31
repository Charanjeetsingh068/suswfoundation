import Picture from '../../../components/media/Picture';
import Button from '../../../components/ui/Button';
import SectionHeading from '../../../components/ui/SectionHeading';
import { photos } from '../../../data/photos';
import { teamSheet } from '../../../data/sports';
import { sportEntryLink } from '../../../data/entry';

/** What a team has to do first: four lines from the captain, beside the captain. */
export default function EnterTeam() {
  return (
    <section className="section section--white">
      <div className="wrap enter">
        <div className="enter__main">
          <SectionHeading title="Enter your team">The captain fills in one form for the whole side. Have these four things ready.</SectionHeading>
          <ol className="enter__sheet" aria-label="What the captain sends" data-motion="mark">
            {teamSheet.map(([name, text], i) => <li key={name}><b aria-hidden="true">{i + 1}</b><strong>{name}</strong> <span>{text}</span></li>)}
          </ol>
          <Button to={sportEntryLink('cricket')}>Enter your team</Button>
        </div>
        <div className="enter__photo" data-motion="settle"><Picture photo={photos.captain} sizes="(min-width: 768px) 46vw, 110vw" tall={{ when: '(min-width: 768px)', sizes: '46vw' }} /></div>
      </div>
    </section>
  );
}
