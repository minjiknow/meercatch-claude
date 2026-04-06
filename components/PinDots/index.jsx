import './style.css';

export default function PinDots({ total = 6, filled = 0, success = false }) {
  return (
    <div className="pinDots" role="status" aria-label={`PIN ${filled}자리 입력됨`}>
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={`pinDot${i < filled ? (success ? ' is-success' : ' is-active') : ''}`}
        />
      ))}
    </div>
  );
}
