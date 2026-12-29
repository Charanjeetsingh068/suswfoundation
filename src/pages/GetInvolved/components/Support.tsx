import { useState } from 'react';
import Button from '../../../components/ui/Button';
import SectionHeading from '../../../components/ui/SectionHeading';
import { donationAmounts } from '../../../data/sponsors';
import { site } from '../../../data/site';
import { rupees } from '../../../utils/format';

const uses = ['Kit and equipment', 'Coaching', 'Travel to events', 'Medical help for injured players'];

// TODO: mention 80G only after the certificate is received. Foreign gifts need FCRA registration first.
export default function Support() {
  const [amount, setAmount] = useState(donationAmounts[0]);
  const upi = site.upiId && `upi://pay?pa=${encodeURIComponent(site.upiId)}&pn=${encodeURIComponent(site.name)}&am=${amount}&cu=INR`;

  return (
    <section className="section section--navy">
      <div className="wrap split">
        <div>
          <SectionHeading title="Help a player">Our deed lets us spend support only on the aims of the trust.</SectionHeading>
          <ul className="plain-list" data-motion="start">{uses.map((use) => <li key={use}>{use}</li>)}</ul>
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
          <p className="empty">UPI details will be added here. Until then, use the form below and we will reply.</p>
        )}
      </div>
    </section>
  );
}
