/** The medical bag beside the track. */
export default function KitBag() {
  return (
    <svg className="kit-bag" viewBox="0 0 440 340" aria-hidden="true">
      <path className="kit-bag__line" d="M150 90 V40 Q150 14 176 14 H264 Q290 14 290 40 V90" />
      <rect className="kit-bag__cloth" x="14" y="90" width="412" height="236" />
      <path className="kit-bag__line" d="M14 140 H150 M290 140 H426" />
      <path className="kit-bag__plus" d="M196 150 h48 v44 h44 v48 h-44 v44 h-48 v-44 h-44 v-48 h44 Z" />
    </svg>
  );
}
