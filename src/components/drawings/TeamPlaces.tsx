/** One box per team in the tournament. */
export default function TeamPlaces({ count }: { count: number }) {
  return (
    <div className="places" data-motion="chalk" role="img" aria-label={`${count} team places`}>
      {Array.from({ length: count }, (_, i) => <span key={i}>{i + 1}</span>)}
    </div>
  );
}
