/** Playing shirt with the sponsor's place marked. */
export default function Jersey() {
  return (
    <svg className="jersey" viewBox="0 0 480 480" aria-hidden="true">
      <path className="jersey__cloth" d="M160 30 L40 90 L4 210 L92 240 L112 190 L112 470 L368 470 L368 190 L388 240 L476 210 L440 90 L320 30 Q240 92 160 30 Z" />
      <path className="jersey__trim" d="M160 30 Q240 92 320 30 M20 158 L104 188 M460 158 L376 188 M112 440 L368 440" />
      <text x="240" y="176" className="jersey__name">YOUR NAME</text>
      <text x="240" y="372" className="jersey__number">26</text>
    </svg>
  );
}
