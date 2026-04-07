import { useState } from "react";
import { useLocation } from "react-router-dom";
import "./style.css";
import "../SettingsPage/style.css";
import DesktopLayout from "../../layout/DesktopLayout";
import faviconSrc from "../../assets/icons/favicon.svg";
import settingIconSrc from "../../assets/icons/setting.svg";
import closeIconSrc from "../../assets/icons/close.svg";
import messageImg from "../../assets/images/message-img.png";
import { UserSettingsView } from "../SettingsPage";

const TABS = [
    { id: "adult", label: "선정성 탐지" },
    { id: "gambling", label: "도박 탐지" },
];

const FEED = {
    adult: [
        {
            label: "이번주",
            items: [
                { id: 1, url: "example1.com/page", meta: "선정성 콘텐츠 탐지 · 14:32", date: "03 / 26" },
                { id: 2, url: "example2.com/adult", meta: "선정성 콘텐츠 탐지 · 11:05", date: "03 / 25" },
                { id: 3, url: "example3.com/video", meta: "선정성 콘텐츠 탐지 · 09:44", date: "03 / 24" },
                { id: 4, url: "example4.com/img", meta: "선정성 콘텐츠 탐지 · 08:21", date: "03 / 24" },
            ],
        },
        {
            label: "저번주",
            items: [
                { id: 5, url: "example5.com/page", meta: "선정성 콘텐츠 탐지 · 17:10", date: "03 / 19" },
                { id: 6, url: "example6.com/stream", meta: "선정성 콘텐츠 탐지 · 15:33", date: "03 / 18" },
                { id: 7, url: "example7.com/clip", meta: "선정성 콘텐츠 탐지 · 13:02", date: "03 / 17" },
                { id: 8, url: "example8.com/post", meta: "선정성 콘텐츠 탐지 · 10:55", date: "03 / 17" },
            ],
        },
        {
            label: "2주 전",
            items: [
                { id: 9, url: "example9.com/feed", meta: "선정성 콘텐츠 탐지 · 16:48", date: "03 / 12" },
                { id: 10, url: "example10.com/img", meta: "선정성 콘텐츠 탐지 · 14:20", date: "03 / 11" },
            ],
        },
    ],
    gambling: [
        {
            label: "이번주",
            items: [
                { id: 11, url: "betting-example.com", meta: "도박 콘텐츠 탐지 · 09:12", date: "03 / 26" },
                { id: 12, url: "casino-example.com", meta: "도박 콘텐츠 탐지 · 08:51", date: "03 / 25" },
            ],
        },
        {
            label: "저번주",
            items: [{ id: 13, url: "slots-example.com", meta: "도박 콘텐츠 탐지 · 11:30", date: "03 / 18" }],
        },
    ],
};

export default function DashboardPage() {
    const location = useLocation();
    const [activeTab, setActiveTab] = useState(TABS[0].id);
    const [showSettings, setShowSettings] = useState(Boolean(location.state?.openSettings));
    const [feedByTab, setFeedByTab] = useState(FEED);
    const [checked, setChecked] = useState({});
    const sections = feedByTab[activeTab];
    const allItems = sections.flatMap((s) => s.items);
    const selectedCount = allItems.filter((item) => checked[item.id]).length;

    const toggleCheck = (id) => {
        setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    const handleTabClick = (tabId) => {
        setShowSettings(false);
        setActiveTab(tabId);
    };

    const handleDeleteSelected = () => {
        if (selectedCount === 0) return;

        const activeIds = new Set(allItems.filter((item) => checked[item.id]).map((item) => item.id));

        setFeedByTab((prev) => ({
            ...prev,
            [activeTab]: prev[activeTab]
                .map((section) => ({
                    ...section,
                    items: section.items.filter((item) => !activeIds.has(item.id)),
                }))
                .filter((section) => section.items.length > 0),
        }));

        setChecked((prev) => {
            const next = { ...prev };
            activeIds.forEach((id) => {
                delete next[id];
            });
            return next;
        });
    };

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
                                    <button key={tab.id} type="button" className={`dashPanel-tab${!showSettings && activeTab === tab.id ? " is-active" : ""}`} onClick={() => handleTabClick(tab.id)}>
                                        <span>{tab.label}</span>
                                        <span className="dashPanel-tabChip">{feedByTab[tab.id].flatMap((section) => section.items).length}</span>
                                    </button>
                                ))}
                            </div>
                            <button type="button" className={`settingBtn${showSettings ? " is-active" : ""}`} aria-label="설정" onClick={() => setShowSettings(true)}>
                                <span>설정</span>
                                <img src={settingIconSrc} alt="" aria-hidden="true" />
                            </button>
                        </div>

                        {showSettings ? (
                            <UserSettingsView />
                        ) : (
                            <div className="dashPanel-body">
                                <button type="button" className={`dashPanel-actionBtn${selectedCount === 0 ? " is-disabled" : ""}`} disabled={selectedCount === 0} onClick={handleDeleteSelected}>
                                    선택 삭제
                                </button>

                                <div className="dashPanel-scroll c-scrollbar c-scrollbar-edge">
                                    {sections.map((section) => (
                                        <div key={section.label} className="dashPanel-section">
                                            <div className="dashPanel-sectionRow">
                                                <span className="dashPanel-sectionTitle">{section.label}</span>
                                                <span className="dashPanel-sectionCount">{section.items.length}</span>
                                            </div>

                                                <ul className="dashList">
                                                    {section.items.map((item) => (
                                                        <li key={item.id} className={`dashList-item${checked[item.id] ? " is-selected" : ""}`} onClick={() => toggleCheck(item.id)}>
                                                        <label className="dashList-checkWrap" htmlFor={`check-${item.id}`} onClick={(e) => e.stopPropagation()}>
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
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </DesktopLayout>
    );
}
