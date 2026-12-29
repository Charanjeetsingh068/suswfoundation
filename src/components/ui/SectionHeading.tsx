import type { ReactNode } from 'react';

export default function SectionHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="heading" data-motion="mark">
      <h2>{title}</h2>
      {children && <p className="heading__lead">{children}</p>}
    </div>
  );
}
