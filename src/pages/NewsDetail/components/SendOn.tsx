import { Check, Link2, MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { NewsItem } from '../../../types';

/** Two ways to pass a story on. The address is that of the page itself, wherever the site stands. */
export default function SendOn({ story }: { story: NewsItem }) {
  const [url, setUrl] = useState('');
  const [note, setNote] = useState('');
  useEffect(() => setUrl(`${window.location.origin}${window.location.pathname}`), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setNote('Link copied');
    } catch {
      setNote('Please copy the address from the top of your browser');
    }
  };
  return (
    <div className="send-on">
      <a href={`https://wa.me/?text=${encodeURIComponent([story.title, story.excerpt, url].filter(Boolean).join('\n'))}`} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" />Send on WhatsApp</a>
      <button type="button" onClick={copy}>{note === 'Link copied' ? <Check aria-hidden="true" /> : <Link2 aria-hidden="true" />}Copy the link</button>
      <p role="status">{note}</p>
    </div>
  );
}
