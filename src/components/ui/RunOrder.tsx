interface Props {
  steps: { title: string; text: string }[];
  label: string;
}

/** Steps that happen in order, each behind its number. */
export default function RunOrder({ steps, label }: Props) {
  return (
    <ol className="run-order" aria-label={label} data-motion="start">
      {steps.map(({ title, text }, i) => (
        <li key={title}><b aria-hidden="true">{i + 1}</b><h3>{title}</h3><p>{text}</p></li>
      ))}
    </ol>
  );
}
