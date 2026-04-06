import './style.css';
import faviconSrc from '../../assets/icons/favicon.svg';

export default function WindowFrame({ children, step = 1, total = 5, size = 'sm' }) {
  return (
    <div className={`windowFrame${size === 'md' ? ' is-md' : ''}`}>
      <div className="windowFrame-titleBar">
        <img src={faviconSrc} alt="" className="windowFrame-appIcon" aria-hidden="true" />
        <span className="windowFrame-version">
          <span className="windowFrame-versionLabel">Meercat.ch ㅡ </span>
          <span className="windowFrame-versionStep">{step} / {total}</span>
        </span>
      </div>
      <div className="windowFrame-body">
        {children}
      </div>
    </div>
  );
}
