import { Link } from 'react-router-dom';
import { deed } from '../../../data/deed';
import { images } from '../../../data/images';
import { addressLine, site } from '../../../data/site';
import { contactLink } from '../../../data/topics';

const facts = [
  ['Type', 'Public charitable trust, not for profit'],
  ['Regd. No.', site.regdNo],
  ['Accounts', 'Yearly audit by a chartered accountant, as the deed requires'],
  ['Office', addressLine],
];

/** The trust set out like its own letterhead: emblem and full name on top, four facts under it, then the deed itself and what it promises. */
export default function Letterhead() {
  const { logo } = images;
  const { pages } = deed;
  return (
    <section className="section section--white" aria-labelledby="letterhead">
      <div className="wrap letterhead">
        <div className="letterhead__top" data-motion="start">
          <img src={logo.src} width={logo.width} height={logo.height} alt="" loading="lazy" />
          <div>
            <h2 id="letterhead">The trust on paper</h2>
            <p className="letterhead__name">{site.name}</p>
          </div>
          <Link className="text-link" to={contactLink('other')}>Ask us about the trust</Link>
        </div>
        <dl className="letterhead__facts" data-motion="chalk">
          {facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <div className="deed">
          {/* The same link as the button, so it is hidden from screen readers and the Tab key. */}
          <a className="deed__sheet" href={deed.file} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
            <span><img src={pages.src} srcSet={`${pages.small} 400w, ${pages.src} 760w`} sizes="(min-width: 640px) 24vw, 92vw" width={pages.width} height={pages.height} alt="" loading="lazy" /></span>
          </a>
          <div className="deed__words">
            <h3 id="promises">What the deed promises</h3>
            <p>The trust deed was made at Ambala in 2026. In plain words, it says:</p>
          </div>
          <ul className="deed__promises" aria-labelledby="promises" data-motion="start">
            {deed.promises.map(({ title, text }) => <li key={title}><b>{title}</b><span>{text}</span></li>)}
          </ul>
          <div className="deed__open">
            <a className="button" href={deed.file} target="_blank" rel="noreferrer">Read the trust deed</a>
            <p>{deed.size}. Home addresses, ages and ID numbers are covered.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
