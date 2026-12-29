import { Link } from 'react-router-dom';

export default function Breadcrumbs({ trail = [], current }: { trail?: { label: string; to: string }[]; current: string }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        {[{ label: 'Home', to: '/' }, ...trail].map(({ label, to }) => (
          <li key={to}><Link to={to}>{label}</Link></li>
        ))}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
