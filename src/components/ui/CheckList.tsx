import { Check } from 'lucide-react';

export default function CheckList({ items }: { items: string[] }) {
  return <ul className="checks" data-motion="chalk">{items.map((item) => <li key={item}><Check aria-hidden="true" /><span>{item}</span></li>)}</ul>;
}
