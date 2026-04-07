import { useEffect, useRef, useState } from "react";
import "./style.css";
import profileSrc from "../../assets/icons/profile.svg";

const COUNT_OPTIONS = ["낮음", "보통", "높음", "매우 높음"];

export function UserSettingsView({ isManager = false }) {
    const [settings, setSettings] = useState({
        detectNotif: true,
        detectShare: true,
        reportView: true,
        popupShare: false,
    });
    const [detectCount, setDetectCount] = useState("보통");
    const [detectCountOpen, setDetectCountOpen] = useState(false);
    const detectCountRef = useRef(null);

    const toggle = (key) => setSettings((prev) => ({ ...prev, [key]: !prev[key] }));

    useEffect(() => {
        const handleOutside = (e) => {
            if (detectCountRef.current && !detectCountRef.current.contains(e.target)) {
                setDetectCountOpen(false);
            }
        };

        document.addEventListener("mousedown", handleOutside);
        return () => document.removeEventListener("mousedown", handleOutside);
    }, []);

    return (
        <div className="dashSettings c-scrollbar">
            <div className="dashSettings-group dashSettings-profileGroup">
                <p className="dashSettings-groupTitle">기본정보</p>
                <div className="dashSettings-profile">
                    <div className="dashSettings-avatar">
                        <img src={profileSrc} alt="" aria-hidden="true" />
                    </div>
                    <div className="dashSettings-profileInfo">
                        <p className="dashSettings-name">김민준</p>
                        <p className="dashSettings-role">서울중학교 · 2학년 3반 15번</p>
                    </div>
                    <button type="button" className="dashSettings-serverBtn">
                        직접관리
                    </button>
                </div>
            </div>

            {isManager ? (
                <div className="dashSettings-group">
                    <p className="dashSettings-groupTitle">매니저 관리</p>
                    <div className="dashSettings-row dashSettings-managerRow">
                        <p className="dashSettings-managerDesc">탐지 정책, 실시간 탐지 제어, PIN 설정은 매니저 사이트에서 관리됩니다.</p>
                    </div>
                </div>
            ) : (
                <>
                    <div className="dashSettings-group">
                        <p className="dashSettings-groupTitle">탐지 설정</p>
                        <div className="dashSettings-row">
                            <div className="dashSettings-rowInfo">
                                <p className="dashSettings-rowLabel">실시간 탐지</p>
                                <p className="dashSettings-rowDesc">현재 사용 환경을 실시간으로 탐지</p>
                            </div>
                            <label className="dashSettings-toggle">
                                <input type="checkbox" checked={settings.detectNotif} onChange={() => toggle("detectNotif")} />
                                <span className="dashSettings-toggleSlider" />
                            </label>
                        </div>
                        <div className="dashSettings-row">
                            <div className="dashSettings-rowInfo">
                                <p className="dashSettings-rowLabel">선정성 탐지 정책</p>
                                <p className="dashSettings-rowDesc">탐지 민감도 수준 설정 </p>
                            </div>
                            <div className={`dropbox dashSettings-selectBox${detectCountOpen ? " is-open" : ""}`} ref={detectCountRef}>
                                <button type="button" className="dropbox-toggle" onClick={() => setDetectCountOpen((prev) => !prev)} aria-haspopup="listbox" aria-expanded={detectCountOpen}>
                                    <p className="selected-text">{detectCount}</p>
                                    <svg className="dropbox-arrow" width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                                        <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </button>
                                <ul className="dropbox-option" role="listbox">
                                    {COUNT_OPTIONS.map((n) => (
                                        <li key={n} className={detectCount === n ? "is-selected" : ""} role="option" aria-selected={detectCount === n}>
                                            <button
                                                type="button"
                                                className="option-text"
                                                onClick={() => {
                                                    setDetectCount(n);
                                                    setDetectCountOpen(false);
                                                }}
                                            >
                                                {n}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="dashSettings-group">
                        <p className="dashSettings-groupTitle">알림</p>
                        <div className="dashSettings-row">
                            <div className="dashSettings-rowInfo">
                                <p className="dashSettings-rowLabel">탐지 알림</p>
                                <p className="dashSettings-rowDesc">탐지 발생 시 알림 표시</p>
                            </div>
                            <label className="dashSettings-toggle">
                                <input type="checkbox" checked={settings.detectShare} onChange={() => toggle("detectShare")} />
                                <span className="dashSettings-toggleSlider" />
                            </label>
                        </div>
                        <div className="dashSettings-row">
                            <div className="dashSettings-rowInfo">
                                <p className="dashSettings-rowLabel">담당자 보고</p>
                                <p className="dashSettings-rowDesc">매니저에게 탐지 결과 전송</p>
                            </div>
                            <label className="dashSettings-toggle">
                                <input type="checkbox" checked={settings.reportView} onChange={() => toggle("reportView")} />
                                <span className="dashSettings-toggleSlider" />
                            </label>
                        </div>
                        <div className="dashSettings-row">
                            <div className="dashSettings-rowInfo">
                                <p className="dashSettings-rowLabel">알림 유형</p>
                                <p className="dashSettings-rowDesc">탐지 경고 알림 표시 방식</p>
                            </div>
                            <label className="dashSettings-toggle">
                                <input type="checkbox" checked={settings.popupShare} onChange={() => toggle("popupShare")} />
                                <span className="dashSettings-toggleSlider" />
                            </label>
                        </div>
                    </div>
                </>
            )}

            <div className="dashSettings-group">
                <p className="dashSettings-groupTitle">정보</p>
                <div className="dashSettings-row">
                    <div className="dashSettings-rowInfo">
                        <p className="dashSettings-rowLabel">단말기 정보</p>
                        <p className="dashSettings-rowDesc">Windows 10 Home · 64bit</p>
                    </div>
                    <span className="dashSettings-infoValue">DESKTOP-MC01</span>
                </div>
                <div className="dashSettings-row">
                    <div className="dashSettings-rowInfo">
                        <p className="dashSettings-rowLabel">제품버전</p>
                        <p className="dashSettings-rowDesc">최신 업데이트 확인 가능</p>
                    </div>
                    <div className="dashSettings-infoRight">
                        <span className="dashSettings-infoValue">v1.0.0</span>
                        <button type="button" className="dashSettings-updateBtn">
                            업데이트
                        </button>
                    </div>
                </div>
                <div className="dashSettings-row">
                    <div className="dashSettings-rowInfo">
                        <p className="dashSettings-rowLabel">엔진버전</p>
                    </div>
                    <span className="dashSettings-infoValue">v2.3.1</span>
                </div>
            </div>
        </div>
    );
}

export function ManagerSettingsView() {
    return <UserSettingsView isManager />;
}
