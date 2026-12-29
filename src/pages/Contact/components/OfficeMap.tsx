import { useState } from 'react';
import HeadArt from '../../../components/drawings/HeadArt';
import Button from '../../../components/ui/Button';
import { addressLine } from '../../../data/site';

/** Google Maps loads only when asked for. TODO: use the exact map pin once shared. */
export default function OfficeMap() {
  const [open, setOpen] = useState(false);
  if (!open) return <div className="map-door"><HeadArt art="pin" /><Button look="line-light" onClick={() => setOpen(true)}>Show map</Button></div>;
  return <iframe className="map" title="Map of our office" src={`https://www.google.com/maps?q=${encodeURIComponent(addressLine)}&output=embed`} />;
}
