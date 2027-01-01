import logoSmall from '../assets/images/logo/logo-112.webp';
import logoPhone from '../assets/images/logo/logo-200.webp';
import logoHeader from '../assets/images/logo/logo-320.webp';
import logoLarge from '../assets/images/logo/logo-400.webp';
import gurcharanKumar from '../assets/images/team/gurcharan-kumar.webp';
import gurpreetSingh from '../assets/images/team/gurpreet-singh.webp';
import jasvinderSingh from '../assets/images/team/jasvinder-singh.webp';
import parvinderPalSingh from '../assets/images/team/parvinder-pal-singh.webp';
import rajKumar from '../assets/images/team/raj-kumar.webp';
import rajeshKumar from '../assets/images/team/rajesh-kumar.webp';
import satnamSingh from '../assets/images/team/satnam-singh.webp';
import sukhvirSingh from '../assets/images/team/sukhvir-singh.webp';
import sumitKumar from '../assets/images/team/sumit-kumar.webp';
import udhamSingh from '../assets/images/history/udham-singh-portrait-960.webp';
import udhamSinghSmall from '../assets/images/history/udham-singh-portrait-480.webp';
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
  /** The header logo, 64 to 100px wide. It stands on every page, so the small file comes first. */
  logoHeader: { src: logoHeader, srcSet: `${logoPhone} 200w, ${logoHeader} 320w`, sizes: '(min-width: 1024px) 100px, 64px', width: 320, height: 298, alt: site.name },
  /** The bearded face of the logo (owner, 2026-12-30). Made with AI, as the label inside the owner's file says: never call it a photograph, and keep the credit. */
  udhamSingh: { src: udhamSingh, srcSet: `${udhamSinghSmall} 480w, ${udhamSingh} 960w`, width: 960, height: 1200, alt: 'Portrait of Udham Singh with a full beard, in a white turban and brown coat', credit: 'Portrait made with AI' },
  /** Portraits, all 240 x 280. */
  team: { gurcharanKumar, gurpreetSingh, jasvinderSingh, parvinderPalSingh, rajKumar, rajeshKumar, satnamSingh, sukhvirSingh, sumitKumar },
};
