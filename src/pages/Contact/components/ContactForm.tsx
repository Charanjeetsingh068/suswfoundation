import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import MessageForm from '../../../components/ui/MessageForm';
import { topicById, topics } from '../../../data/topics';

/** Every subject in one list. It opens on the one named in the link. */
export default function ContactForm() {
  const [params] = useSearchParams();
  const asked = params.get('about');
  const [topic, setTopic] = useState(topicById('other')!);

  // Read after the first paint: the ready-made HTML does not know the address's ?about=.
  useEffect(() => {
    const found = topicById(asked);
    if (found) setTopic(found);
  }, [asked]);

  return <MessageForm page="Contact" topics={topics} topic={topic} onTopic={setTopic} />;
}
