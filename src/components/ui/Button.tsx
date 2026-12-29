import type { MouseEvent, ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface Props {
  children: ReactNode;
  /** `cta` is the one filled kesari button on a screen. */
  look?: 'cta' | 'line' | 'line-light';
  to?: string;
  href?: string;
  type?: 'button' | 'submit';
  onClick?: (event: MouseEvent) => void;
}

export default function Button({ children, look = 'line', to, href, type = 'button', onClick }: Props) {
  const className = `button button--${look}`;
  if (to) return <Link className={className} to={to}>{children}</Link>;
  if (href) {
    const external = href.startsWith('http');
    return (
      <a className={className} href={href} onClick={onClick} {...(external && { target: '_blank', rel: 'noopener noreferrer' })}>
        {children}
      </a>
    );
  }
  return <button className={className} type={type} onClick={onClick}>{children}</button>;
}
