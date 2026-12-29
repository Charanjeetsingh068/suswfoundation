import { useEffect, useState } from 'react';

/** True while the page is scrolled further down than `distance` pixels. */
export function useScrolledPast(distance: number) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const check = () => setPast(window.scrollY > distance);
    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, [distance]);
  return past;
}
