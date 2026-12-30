import { Fragment } from 'react';
import { Mail, Phone } from 'lucide-react';
import { site } from '../../data/site';

type Props = { phone?: string; email?: string };

export default function ContactLinks({ phone = site.phone, email = site.email }: Props) {
  const rows = [
    { label: 'Phone', value: phone, href: `tel:${phone.replace(/[^+\d]/g, '')}`, Icon: Phone },
    { label: 'Email', value: email, href: `mailto:${email}`, Icon: Mail },
  ];
  return (
    <ul className="contact-links">
      {rows.map(({ label, value, href, Icon }) => (
        <li key={label}>
          {value ? (
            <a href={href} aria-label={value}><Icon aria-hidden="true" /><span>{value.split('@').map((part, i) => <Fragment key={part}>{i > 0 && <><wbr />@</>}{part}</Fragment>)}</span></a>
          ) : (
            <div><Icon aria-hidden="true" /><span>{label}: TBA</span></div>
          )}
        </li>
      ))}
    </ul>
  );
}
