import { useEffect, useState } from 'react';

/** Today on the visitor's clock, YYYY-MM-DD. Empty at first, so the page matches the HTML that was made earlier. */
export function useToday(): string {
  const [today, setToday] = useState('');
  useEffect(() => {
    const now = new Date();
    setToday([now.getFullYear(), now.getMonth() + 1, now.getDate()].map((part) => String(part).padStart(2, '0')).join('-'));
  }, []);
  return today;
}
