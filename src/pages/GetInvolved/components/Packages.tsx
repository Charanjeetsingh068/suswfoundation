import { useState } from 'react';
import SponsorGround from '../../../components/drawings/SponsorGround';
import SectionHeading from '../../../components/ui/SectionHeading';
import { packages } from '../../../data/sponsors';

/** Pick a package and see its place on the ground. */
export default function Packages() {
  const [picked, setPicked] = useState(packages[0].name);
  return (
    <section className="section section--white">
      <div className="wrap">
        <SectionHeading title="Where your name goes">Pick a package to see its place on the ground. We agree the rest with each sponsor in person.</SectionHeading>
        <div className="sponsor-spots">
          <ul data-motion="start">
            {packages.map(({ name, placement }) => (
              <li key={name}>
                <button type="button" aria-pressed={name === picked} onClick={() => setPicked(name)}>
                  <b>{name}</b> <span>{placement}</span>
                </button>
              </li>
            ))}
          </ul>
          <SponsorGround picked={picked} />
        </div>
      </div>
    </section>
  );
}
