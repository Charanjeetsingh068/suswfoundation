import type { Question } from '../../types';

export default function Faq({ items }: { items: Question[] }) {
  return (
    <div className="faq" data-motion="chalk">
      {items.map(({ question, answer }) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
