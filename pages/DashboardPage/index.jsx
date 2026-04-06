import { useState } from "react";
import "./style.css";
import DesktopLayout from "../../layout/DesktopLayout";
import faviconSrc from "../../assets/icons/favicon.svg";
import settingIconSrc from "../../assets/icons/setting.svg";
import closeIconSrc from "../../assets/icons/close.svg";
import messageImg from "../../assets/images/message-img.png";

const TABS = [
    { id: "adult", label: "선정성 탐지", count: 20 },
    { id: "gambling", label: "도박 탐지", count: 2 },
];

const FEED = {
    adult: [
        { id: 1, url: "example1.com/page", meta: "선정성 콘텐츠 탐지 · 14:32", date: "03 / 19" },
        { id: 2, url: "example1.com/page", meta: "선정성 콘텐츠 탐지 · 14:32", date: "03 / 19" },
        { id: 3, url: "example1.com/page", meta: "선정성 콘텐츠 탐지 · 14:32", date: "03 / 19" },
        { id: 4, url: "example1.com/page", meta: "선정성 콘텐츠 탐지 · 14:32", date: "03 / 19" },
        { id: 5, url: "example1.com/page", meta: "선정성 콘텐츠 탐지 · 14:32", date: "03 / 19" },
        { id: 6, url: "example1.com/page", meta: "선정성 콘텐츠 탐지 · 14:32", date: "03 / 19" },
    ],
    gambling: [
        { id: 7, url: "betting-example.com", meta: "도박 콘텐츠 탐지 · 09:12", date: "03 / 19" },
        { id: 8, url: "casino-example.com", meta: "도박 콘텐츠 탐지 · 08:51", date: "03 / 18" },
    ],
};

export default function DashboardPage() {
    const [activeTab, setActiveTab] = useState(TABS[0].id);
    const [checked, setChecked] = useState({});
    const [unlockActive, setUnlockActive] = useState(false);
    const items = FEED[activeTab];
    const selectedCount = items.filter((item) => checked[item.id]).length;

    const toggleCheck = (id) => {
        setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    const activeCount = TABS.find((tab) => tab.id === activeTab)?.count ?? items.length;

    return (
        <DesktopLayout>
            <div className="dashPanelWrap">
                <div className="dashPanelDock">
                    <div className="dashPanel">
                        <div className="panelTitleBar">
                            <img src={faviconSrc} alt="" className="panelTitleBar-appIcon" aria-hidden="true" />
                            <span className="panelTitleBar-version">Meercat.ch</span>
                            <button type="button" className="panelTitleBar-closeBtn" aria-label="닫기">
                                <img src={closeIconSrc} alt="" aria-hidden="true" />
                            </button>
                        </div>

                        <div className="dashPanel-tabBar">
                            <div className="dashPanel-tabs">
                                {TABS.map((tab) => (
                                    <button key={tab.id} type="button" className={`dashPanel-tab${activeTab === tab.id ? " is-active" : ""}`} onClick={() => setActiveTab(tab.id)}>
                                        <span>{tab.label}</span>
                                        <span className="dashPanel-tabChip">{tab.count}</span>
                                    </button>
                                ))}
                            </div>
                            <button type="button" className="dashPanel-settingBtn" aria-label="설정">
                                <span>설정</span>
                                <img src={settingIconSrc} alt="" aria-hidden="true" />
                            </button>
                        </div>

                        <div className="dashPanel-body">
                            <button type="button" className={`dashPanel-actionBtn${selectedCount === 0 ? " is-disabled" : ""}`} disabled={selectedCount === 0}>
                                선택 삭제
                            </button>

                            <div className="dashPanel-sectionRow">
                                <span className="dashPanel-sectionTitle">이번주</span>
                                <span className="dashPanel-sectionCount">{activeCount}</span>
                            </div>

                            <ul className="dashList">
                                {items.map((item) => (
                                    <li key={item.id} className={`dashList-item${checked[item.id] ? " is-selected" : ""}`} onClick={() => toggleCheck(item.id)}>
                                        <label className="dashList-checkWrap" htmlFor={`check-${item.id}`}>
                                            <input id={`check-${item.id}`} type="checkbox" className="dashList-checkInput" checked={!!checked[item.id]} onChange={() => toggleCheck(item.id)} />
                                            <span className={`dashList-checkBox${checked[item.id] ? " is-checked" : ""}`} aria-hidden="true" />
                                        </label>

                                        <div className="dashList-thumb">
                                            <img src={messageImg} alt="" aria-hidden="true" />
                                        </div>

                                        <div className="dashList-info">
                                            <p className="dashList-name">{item.url}</p>
                                            <p className="dashList-meta">{item.meta}</p>
                                        </div>

                                        <div className="dashList-side">
                                            <span className="dashList-date">{item.date}</span>
                                            <button type="button" className="dashList-copyBtn" onClick={(e) => e.stopPropagation()}>
                                                링크복사
                                            </button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="dashStatusBar">
                        <span className="dashStatusBar-handle" aria-hidden="true">
                            <span></span>
                            <span></span>
                        </span>
                        <div className="dashStatusBar-brand">
                            <img src={faviconSrc} alt="" className="dashStatusBar-icon" aria-hidden="true" />
                            <span className="dashStatusBar-name">Meercat.ch</span>
                        </div>
                        <span className="dashStatusBar-chip is-alert">
                            <span aria-hidden="true">🔞</span>
                            <span>20</span>
                        </span>
                        <span className="dashStatusBar-chip is-safe">
                            <span aria-hidden="true">🎰</span>
                            <span>3</span>
                        </span>
                        <span className="dashStatusBar-iconBtn is-warning is-active" aria-hidden="true"></span>
                        <button
                            type="button"
                            className={`dashStatusBar-iconBtn is-unlock${unlockActive ? " is-active" : ""}`}
                            aria-pressed={unlockActive}
                            aria-label="잠금 해제 표시"
                            onClick={() => setUnlockActive((prev) => !prev)}
                        ></button>
                    </div>
                </div>
            </div>
        </DesktopLayout>
    );
}
