/** Three stumps with the bails on. */
export default function Wicket() {
  return (
    <svg className="wicket" viewBox="0 0 230 420" aria-hidden="true">
      {[10, 104, 198].map((x) => <rect key={x} x={x} y="26" width="22" height="394" />)}
      <rect x="6" y="8" width="104" height="13" rx="6" />
      <rect x="120" y="8" width="104" height="13" rx="6" />
    </svg>
  );
}
