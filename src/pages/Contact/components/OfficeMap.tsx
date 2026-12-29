import { useState } from 'react';
import Button from '../../../components/ui/Button';
import { addressLine } from '../../../data/site';

/** Google Maps loads only when asked for. TODO: use the exact map pin once shared. */
export default function OfficeMap() {
  const [open, setOpen] = useState(false);
  if (!open) return <Button onClick={() => setOpen(true)}>Show map</Button>;
  return <iframe className="map" title="Map of our office" src={`https://www.google.com/maps?q=${encodeURIComponent(addressLine)}&output=embed`} />;
}
