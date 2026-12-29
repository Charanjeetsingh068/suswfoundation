import Ball from '../drawings/Ball';

/** Lies on the top line of a .run-row: under the pointer the line turns kesari and a ball rolls along it. */
export default function RunLine() {
  return <span className="run-line" aria-hidden="true"><span className="run-line__ball"><Ball /></span></span>;
}
