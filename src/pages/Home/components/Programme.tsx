const items = ['100 m', '200 m', 'Long jump', 'Cricket', 'Coaching', 'Kit', 'Scholarships', 'Injury care'];

/** One long level line of what we do, pulled along by the scroll. */
export default function Programme() {
  return (
    <div className="programme" aria-hidden="true">
      <p data-drift="-30">{[...items, ...items].map((item, i) => <span key={i}>{item}</span>)}</p>
    </div>
  );
}
