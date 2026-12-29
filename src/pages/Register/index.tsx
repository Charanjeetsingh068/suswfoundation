import { useSearchParams } from 'react-router-dom';
import PageHead from '../../components/ui/PageHead';
import Seo from '../../components/ui/Seo';
import { useHydrated } from '../../hooks/useHydrated';
import AthleteForm from './components/AthleteForm';
import ChooseEntry from './components/ChooseEntry';
import TeamForm from './components/TeamForm';

export default function Register() {
  const [params] = useSearchParams();
  const hydrated = useHydrated();
  const as = hydrated ? params.get('as') : null;

  return (
    <>
      <Seo />
      <PageHead art="relay" title="Register for an event" crumb="Register" />
      <section className="section section--white">
        <div className="wrap">
          {as === 'athlete' ? <AthleteForm /> : as === 'team' ? <TeamForm /> : <ChooseEntry />}
        </div>
      </section>
    </>
  );
}
