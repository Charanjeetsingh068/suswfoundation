import SectionHeading from '../../../components/ui/SectionHeading';
import Button from '../../../components/ui/Button';
import type { Service } from '../../../data/services';
import { serviceLink } from '../../../data/topics';

/** Every service begins the same way: its name, what it is, who it is for. */
export function Say({ service }: { service: Service }) {
  return (
    <div className="serve__say">
      <SectionHeading title={service.title}>{service.intro}</SectionHeading>
      <p className="serve__who"><b>For:</b> {service.whoFor}</p>
    </div>
  );
}

/** The button that opens the form on the right subject. */
export const Ask = ({ service: { ask, topic } }: { service: Service }) => <div className="serve__ask"><Button to={serviceLink(topic)}>{ask}</Button></div>;
