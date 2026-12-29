/** A 400 m track from above, with the two sprint starts and the cricket strip in the middle. */
export default function TrackPlan() {
  return (
    <svg className="track-plan" viewBox="0 0 640 420" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((lane) => (
        <rect key={lane} className="track-plan__lane" x={20 + lane * 14} y={20 + lane * 14} width={600 - lane * 28} height={380 - lane * 28} rx={190 - lane * 14} />
      ))}
      <rect className="track-plan__pitch" x="270" y="184" width="100" height="26" />
      <path className="track-plan__mark" d="M430 344 V400 M210 20 V76" />
      <path className="track-plan__finish" d="M210 344 V400" />
      <text x="430" y="330">Finish</text>
      <text x="210" y="330">100 m</text>
      <text x="210" y="126">200 m</text>
      <text x="320" y="250">22 yards</text>
    </svg>
  );
}
