import logoSmall from '../assets/images/logo/logo-112.webp';
import logoHeader from '../assets/images/logo/logo-320.webp';
import logoLarge from '../assets/images/logo/logo-400.webp';
import portrait from '../assets/images/art/portrait.svg';
import gurcharanKumar from '../assets/images/team/gurcharan-kumar.webp';
import gurpreetSingh from '../assets/images/team/gurpreet-singh.webp';
import jasvinderSingh from '../assets/images/team/jasvinder-singh.webp';
import parvinderPalSingh from '../assets/images/team/parvinder-pal-singh.webp';
import rajKumar from '../assets/images/team/raj-kumar.webp';
import rajeshKumar from '../assets/images/team/rajesh-kumar.webp';
import satnamSingh from '../assets/images/team/satnam-singh.webp';
import sukhvirSingh from '../assets/images/team/sukhvir-singh.webp';
import sumitKumar from '../assets/images/team/sumit-kumar.webp';
import { site } from './site';

/** The only place images are imported. */
export const images = {
  logo: {
    src: logoLarge,
    width: 400,
    height: 372,
    alt: 'Foundation emblem: portrait of Shaheed Udham Singh between two runners, under a tricolour ribbon',
  },
  logoSmall: { src: logoSmall, width: 112, height: 112, alt: '' },
  /** The header logo, about 160px wide on large screens. */
  logoHeader: { src: logoHeader, width: 320, height: 298, alt: site.name },
  portrait: { src: portrait, width: 640, height: 545, alt: 'Portrait of Shaheed Udham Singh, engraved in lines from the foundation emblem' },
  /** Portraits, all 240 x 280. */
  team: { gurcharanKumar, gurpreetSingh, jasvinderSingh, parvinderPalSingh, rajKumar, rajeshKumar, satnamSingh, sukhvirSingh, sumitKumar },
};
