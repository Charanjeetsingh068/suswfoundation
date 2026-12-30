import { FileCheck, FileClock } from 'lucide-react';
import { documents } from '../../../data/documents';

export default function Documents() {
  return (
    <ul className="documents" aria-label="Trust documents" data-motion="start">
      {documents.map(({ name, text, file }) => (
        <li key={name}>
          {file ? <FileCheck aria-hidden="true" /> : <FileClock aria-hidden="true" />}
          <h3>{name}</h3>
          <p>{text}</p>
          {file ? <a className="text-link" href={file}>Open the copy</a> : <p className="documents__state">Coming soon</p>}
        </li>
      ))}
    </ul>
  );
}
