import SectionHeading from '../../../components/ui/SectionHeading';
import { team } from '../../../data/team';

export default function TeamList() {
  return (
    <section className="section section--navy">
      <div className="wrap">
        <SectionHeading title="Our team sheet">Nine people started this trust.</SectionHeading>
        <ol className="team-sheet" data-motion="shutter">
          {team.map(({ name, role, photo }) => (
            <li key={name}>
              <img src={photo} alt={name} width={240} height={280} loading="lazy" />
              <h3>{name}</h3>
              <p>{role}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
