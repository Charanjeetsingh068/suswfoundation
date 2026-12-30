import type { Question } from '../../types';
import Facts from './Facts';
import Faq from './Faq';
import SectionHeading from './SectionHeading';

/** Side by side: what people ask before they enter, and how to read the result afterwards. */
export default function AskAndRead({ questions, readTitle, terms }: { questions: Question[]; readTitle: string; terms: [string, string][] }) {
  return (
    <section className="section">
      <div className="wrap pair">
        <div>
          <SectionHeading title="Before you enter" />
          <Faq items={questions} />
        </div>
        <div>
          <SectionHeading title={readTitle} />
          <Facts rows={terms} />
        </div>
      </div>
    </section>
  );
}
