import SectionHeading from '../../../components/ui/SectionHeading';
import { aims } from '../../../data/legacy';

export default function WhatWeDo() {
  return (
    <section className="section section--white">
      <div className="wrap">
        <SectionHeading title="Between events">What our trust deed commits us to in sport.</SectionHeading>
        <ul className="aims aims--columns" data-motion="start">
          {aims.map(({ title, text }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
