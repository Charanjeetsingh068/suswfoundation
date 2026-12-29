interface Props {
  top: string;
  figure: string;
  name: string;
}

/** Race bib that fills in while the visitor types. */
export default function Bib({ top, figure, name }: Props) {
  return (
    <div className="bib" aria-hidden="true">
      <i /><i /><i /><i />
      <p className="bib__top">{top}</p>
      <p className="bib__figure">{figure}</p>
      <p className="bib__name">{name}</p>
    </div>
  );
}
