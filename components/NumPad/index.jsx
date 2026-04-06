import './style.css';

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '취소', '0', '삭제'];

export default function NumPad({ onInput, onDelete, onCancel }) {
  const handleClick = (key) => {
    if (key === '취소') {
      onCancel?.();
    } else if (key === '삭제') {
      onDelete?.();
    } else {
      onInput?.(key);
    }
  };

  return (
    <div className="numPad">
      {KEYS.map((key) => (
        <button
          key={key}
          type="button"
          className={`numPad-key${key === '취소' || key === '삭제' ? ' is-text' : ''}`}
          onClick={() => handleClick(key)}
          aria-label={key}
        >
          {key}
        </button>
      ))}
    </div>
  );
}
