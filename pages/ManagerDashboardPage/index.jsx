import { useState } from 'react';
import './style.css';
import DesktopLayout from '../../layout/DesktopLayout';
import faviconSrc from '../../assets/icons/favicon.svg';
import closeIconSrc from '../../assets/icons/close.svg';
import settingIconSrc from '../../assets/icons/setting.svg';
import { UserSettingsView } from '../SettingsPage';
import '../SettingsPage/style.css';

const TABS = [
  { id: 'adult', label: '선정성 탐지', count: 20 },
  { id: 'gambling', label: '도박 탐지', count: 3 },
];

function EmptyState({ type }) {
  const config = {
    adult: {
      icon: '🔞',
      title: '매니저관리에서는 앱에서\n선정성 탐지 이력을 직접 제공하지 않습니다',
      desc: '세부 탐지 기록은 매니저 사이트 또는\n보호자 화면에서 확인합니다.',
    },
    gambling: {
      icon: '🎰',
      title: '매니저관리에서는 앱에서\n도박 탐지 이력을 직접 제공하지 않습니다',
      desc: '세부 탐지 기록은 매니저 사이트 또는\n보호자 화면에서 확인합니다.',
    },
  };
  const c = config[type];
  return (
    <div className="mgrEmpty">
      <span className="mgrEmpty-icon">{c.icon}</span>
      <p className="mgrEmpty-title">{c.title}</p>
      <p className="mgrEmpty-desc">{c.desc}</p>
    </div>
  );
}

export default function ManagerDashboardPage() {
  const [activeTab, setActiveTab] = useState('adult');
  const [showSettings, setShowSettings] = useState(false);

  const handleTabClick = (tabId) => {
    setShowSettings(false);
    setActiveTab(tabId);
  };

  return (
    <DesktopLayout>
      <div className="mgrPanelWrap">
        <div className="mgrPanel">
          <div className="mgrPanel-titleBar">
            <img src={faviconSrc} alt="" className="mgrPanel-appIcon" aria-hidden="true" />
            <span className="mgrPanel-title">Meercat.ch</span>
            <span className="mgrPanel-managerChip">매니저관리</span>
            <button type="button" className="mgrPanel-closeBtn" aria-label="닫기">
              <img src={closeIconSrc} alt="" aria-hidden="true" />
            </button>
          </div>

          <div className="mgrPanel-tabBar">
            <div className="mgrPanel-tabs">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`mgrPanel-tab${!showSettings && activeTab === tab.id ? ' is-active' : ''}`}
                  onClick={() => handleTabClick(tab.id)}
                >
                  <span>{tab.label}</span>
                  <span className="mgrPanel-tabChip">{tab.count}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              className={`settingBtn${showSettings ? ' is-active' : ''}`}
              aria-label="설정 및 정보"
              onClick={() => setShowSettings(true)}
            >
              <span>설정 및 정보</span>
              <img src={settingIconSrc} alt="" aria-hidden="true" />
            </button>
          </div>

            <div className="mgrPanel-body">
            {showSettings ? (
              <UserSettingsView isManager />
            ) : (
              <EmptyState type={activeTab} />
            )}
          </div>
        </div>
      </div>
    </DesktopLayout>
  );
}
