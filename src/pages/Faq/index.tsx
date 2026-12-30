import AskPanel from '../../components/ui/AskPanel';
import CtaBand from '../../components/ui/CtaBand';
import FaqList from '../../components/ui/Faq';
import PageHead from '../../components/ui/PageHead';
import SectionHeading from '../../components/ui/SectionHeading';
import Seo from '../../components/ui/Seo';
import { eventsBySport } from '../../data/events';
import { photos } from '../../data/photos';
import { generalQuestions } from '../../data/services';

const groups = [
  { title: 'The foundation', items: generalQuestions },
  { title: 'Athletics', items: eventsBySport('athletics').flatMap(({ questions }) => questions) },
  { title: 'Cricket', items: eventsBySport('cricket').flatMap(({ questions }) => questions) },
];
const jsonLd = {
  '@type': 'FAQPage',
  mainEntity: groups.flatMap(({ items }) => items).map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
};

export default function Faq() {
  return (
    <>
      <Seo jsonLd={jsonLd} />
      <PageHead photo={photos.ballInHand} title="Questions and answers" crumb="Questions">
        <p>What players, parents and captains ask us most.</p>
      </PageHead>
      <section className="section section--white">
        <div className="wrap split split--ask">
          <div className="faq-groups">
            {groups.map(({ title, items }) => <div key={title}><SectionHeading title={title} /><FaqList items={items} /></div>)}
          </div>
          <AskPanel />
        </div>
      </section>
      <CtaBand title="Ready to enter?" text="Pick athletics or cricket, and send one short message." to="/register" label="Register now" />
    </>
  );
}
