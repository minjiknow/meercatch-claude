import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './style.css';
import DesktopLayout from '../../layout/DesktopLayout';
import PinDots from '../../components/PinDots';
import NumPad from '../../components/NumPad';
import faviconSrc from '../../assets/icons/favicon.svg';
import settingIconSrc from '../../assets/icons/setting.svg';
import closeIconSrc from '../../assets/icons/close.svg';

const PIN_LENGTH = 6;
const TABS = [
  { id: 'adult', label: '선정성 탐지', count: 20 },
  { id: 'gambling', label: '도박 탐지', count: 2 },
];

export default function MainPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(TABS[0].id);
  const [pin, setPin] = useState([]);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInput = (key) => {
    if (isSuccess) return;
    setPin((prev) => {
      if (prev.length >= PIN_LENGTH) return prev;
      const next = [...prev, key];
      if (next.length === PIN_LENGTH) {
        setTimeout(() => {
          setIsSuccess(true);
          navigate('/dashboard');
        }, 200);
      }
      return next;
    });
  };

  const handleDelete = () => {
    if (isSuccess) return;
    setPin((prev) => prev.slice(0, -1));
  };

  const handleCancel = () => {
    setPin([]);
    setIsSuccess(false);
  };

  return (
    <DesktopLayout>
      <div className="mainPanelWrap">
        <div className="mainPanel">
          <div className="panelTitleBar">
            <img src={faviconSrc} alt="" className="panelTitleBar-appIcon" aria-hidden="true" />
            <span className="panelTitleBar-version">Meercat.ch</span>
            <button type="button" className="panelTitleBar-closeBtn" aria-label="닫기">
              <img src={closeIconSrc} alt="" aria-hidden="true" />
            </button>
          </div>

          <div className="mainPanel-tabBar">
            <div className="mainPanel-tabs">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`mainPanel-tab${activeTab === tab.id ? ' is-active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span>{tab.label}</span>
                  <span className="mainPanel-tabChip">{tab.count}</span>
                </button>
              ))}
            </div>
            <button type="button" className="mainPanel-settingBtn" aria-label="설정">
              <span>설정</span>
              <img src={settingIconSrc} alt="" aria-hidden="true" />
            </button>
          </div>

          <div className="mainPanel-content">
            <h2 className="modeTitle">직접관리 잠금 해제</h2>
            <p className="modeDesc">설정된 PIN 6자리를 입력하세요.</p>
            <PinDots total={PIN_LENGTH} filled={pin.length} success={isSuccess} />
            <NumPad onInput={handleInput} onDelete={handleDelete} onCancel={handleCancel} />
          </div>
        </div>
      </div>
    </DesktopLayout>
  );
}
