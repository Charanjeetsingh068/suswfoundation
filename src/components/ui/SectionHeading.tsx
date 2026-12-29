import type { ReactNode } from 'react';
import Words from './Words';

export default function SectionHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="heading" data-motion="words">
      <h2><Words>{title}</Words></h2>
      {children && <p className="heading__lead">{children}</p>}
    </div>
  );
}
