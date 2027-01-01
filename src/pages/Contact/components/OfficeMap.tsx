import Button from '../../../components/ui/Button';
import Facts from '../../../components/ui/Facts';
import SectionHeading from '../../../components/ui/SectionHeading';
import { places, site } from '../../../data/site';

/** Every place of the foundation: its address, and beside it on Google Maps. The map loads as the visitor comes near it. */
export default function OfficeMap() {
  return (
    <section className="section section--mown">
      <div className="wrap offices">
        {places.map(({ name, address, map }) => (
          <div key={name} className="office">
            <div>
              <SectionHeading title={name} />
              <Facts
                rows={[
                  ['Address', address],
                  ...(site.officeHours ? [['Office hours', site.officeHours] as [string, string]] : []),
                  ['Before you visit', 'Please call first, so that someone is there to meet you.'],
                ]}
              />
              <div className="actions"><Button href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(map)}`}>Get directions</Button></div>
            </div>
            <iframe className="map" title={`Map: ${name}`} loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent(map)}&z=15&output=embed`} />
          </div>
        ))}
      </div>
    </section>
  );
}
