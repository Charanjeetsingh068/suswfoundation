import { useEffect, useState } from 'react';

/** False in the ready-made HTML and on first paint, true afterwards. Use before reading ?query values. */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
