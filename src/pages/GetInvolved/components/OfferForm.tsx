import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import MessageForm from '../../../components/ui/MessageForm';
import PhotoPicker from '../../../components/ui/PhotoPicker';
import SectionHeading from '../../../components/ui/SectionHeading';
import { offers } from '../../../data/offers';
import { topics } from '../../../data/topics';
import PhotoSwap from './PhotoSwap';

const subjects = topics.filter(({ group }) => group === 'Support us');

/** Choose how to help, by photograph or in the list of the form; each follows the other. */
export default function OfferForm() {
  const [params] = useSearchParams();
  const way = params.get('way');
  const [id, setId] = useState<string>(offers[0].id);

  // Read after the first paint: the ready-made HTML does not know the address's ?way=.
  useEffect(() => {
    if (offers.some((offer) => offer.id === way)) setId(way!);
  }, [way]);

  return (
    <section className="section section--white" id="offer">
      <div className="wrap">
        <SectionHeading title="How would you like to help?">Choose one and leave your name and number. We talk through the rest with you.</SectionHeading>
        <PhotoPicker legend="How would you like to help?" choices={offers} picked={id} onPick={setId} look="rows" />
        <div className="form-split">
          <div className="form-split__photo"><PhotoSwap photo={offers.find((offer) => offer.id === id)!.beside} /></div>
          <MessageForm page="Get involved" topics={subjects} topic={subjects.find((topic) => topic.id === id)!} onTopic={(topic) => setId(topic.id)} />
        </div>
      </div>
    </section>
  );
}
