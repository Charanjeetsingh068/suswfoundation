import { useState } from 'react';
import Picture from '../../../components/media/Picture';
import Button from '../../../components/ui/Button';
import SectionHeading from '../../../components/ui/SectionHeading';
import { photos } from '../../../data/photos';
import { donationAmounts } from '../../../data/sponsors';
import { site } from '../../../data/site';
import { rupees } from '../../../utils/format';

const uses = ['Kit and equipment', 'Coaching', 'Travel to events', 'Medical help for injured players'];

// TODO: mention 80G only after the certificate is received. Foreign gifts need FCRA registration first.
export default function Support() {
  const [amount, setAmount] = useState(donationAmounts[0]);
  const upi = site.upiId && `upi://pay?pa=${encodeURIComponent(site.upiId)}&pn=${encodeURIComponent(site.name)}&am=${amount}&cu=INR`;

  return (
    <section className="duo duo--navy">
      <div className="duo__photo" data-motion="settle"><Picture photo={photos.sunrise} /></div>
      <div className="duo__text">
        <div>
          <SectionHeading title="Help a player">Our deed lets us spend support only on the aims of the trust.</SectionHeading>
          <ul className="plain-list plain-list--large" data-motion="start">{uses.map((use) => <li key={use}>{use}</li>)}</ul>
        </div>
        {upi ? (
          <div className="give">
            <div className="filter" role="group" aria-label="Amount">
              {donationAmounts.map((value) => (
                <button key={value} type="button" aria-pressed={value === amount} onClick={() => setAmount(value)}>{rupees(value)}</button>
              ))}
            </div>
            <label className="field">
              Another amount in rupees
              <input type="number" min={1} inputMode="numeric" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
            </label>
            <Button look="line-light" href={upi}>Pay {rupees(amount)} by UPI</Button>
          </div>
        ) : (
          <p className="notice notice--light">Please talk to us before you give. Write to us from the Contact page, and we will tell you how to give and what it will pay for.</p>
        )}
      </div>
    </section>
  );
}
