import { useEffect, useState } from "react";
import "./style.css";
import toastImageDefault from "../../assets/images/meercat-toastimg.svg";
import toastImageMuted from "../../assets/images/meercat-toastimg2.svg";
import toastImageSuccess from "../../assets/images/meercat-toastimg3.svg";
import toastImageAlert from "../../assets/images/meercat-toastimg4.svg";

export const TOAST_PRESETS = {
    detectStart: {
        id: "detect-start",
        tone: "info",
        title: "실시간 탐지 시작",
        description: "현재 사용 환경을 실시간으로 탐지합니다.",
        actionLabel: "확인",
        imageSrc: toastImageDefault,
    },
    detectStop: {
        id: "detect-stop",
        tone: "neutral",
        title: "실시간 탐지 중단",
        description: "실시간 탐지가 일시 중단되었습니다.",
        actionLabel: "실행",
        imageSrc: toastImageMuted,
    },
    attentionRequired: {
        id: "attention-required",
        tone: "danger",
        title: "주의가 필요한 사용 감지",
        description: "위험 가능성이 있는 내용이 감지되었습니다.",
        actionLabel: "확인",
        imageSrc: toastImageDefault,
    },
    repeatedRisk: {
        id: "repeated-risk",
        tone: "danger",
        title: "반복 위험 사용 감지",
        description: "유사한 위험 요소가 반복 감지되고 있습니다.",
        actionLabel: "확인",
        imageSrc: toastImageAlert,
    },
    dangerousDetected: {
        id: "dangerous-detected",
        tone: "danger",
        title: "위험한 사용 감지",
        description: "즉시 확인이 필요한 위험 사용이 감지되었습니다.",
        actionLabel: "확인",
        imageSrc: toastImageAlert,
    },
    detectComplete: {
        id: "detect-complete",
        tone: "success",
        title: "실시간 탐지 완료",
        description: "현재 사용 환경을 실시간 탐지 완료하였습니다.",
        actionLabel: "확인",
        imageSrc: toastImageSuccess,
    },
};

export const TOAST_PRESET_LIST = Object.values(TOAST_PRESETS);

export function Toast({ title, description, actionLabel = "확인", tone = "info", imageSrc = toastImageDefault, onAction, className = "" }) {
    return (
        <article className={`toast toast--${tone}${className ? ` ${className}` : ""}`} role="status" aria-live="polite">
            <div className="toast-imageWrap">
                <img src={imageSrc} alt="" className="toast-image" aria-hidden="true" />
            </div>

            <div className="toast-content">
                <p className="toast-title">{title}</p>
                <p className="toast-description">{description}</p>
            </div>

            <button type="button" className="toast-actionBtn" onClick={onAction}>
                {actionLabel}
            </button>
        </article>
    );
}

const DEFAULT_TOAST_DURATION_MS = 5000;

export function ToastStack({ toasts = TOAST_PRESET_LIST, onAction, durationMs = DEFAULT_TOAST_DURATION_MS }) {
    const [visibleToasts, setVisibleToasts] = useState(toasts);

    useEffect(() => {
        setVisibleToasts(toasts);
    }, [toasts]);

    useEffect(() => {
        if (!toasts.length || durationMs == null || durationMs <= 0) return undefined;

        const timeoutIds = toasts.map((toast) =>
            window.setTimeout(() => {
                setVisibleToasts((current) => current.filter((item) => (item.id ?? item.title) !== (toast.id ?? toast.title)));
            }, durationMs),
        );

        return () => {
            timeoutIds.forEach((id) => window.clearTimeout(id));
        };
    }, [toasts, durationMs]);

    if (!visibleToasts.length) return null;

    return (
        <div className="toastStack" role="list">
            {visibleToasts.map((toast) => (
                <div key={toast.id ?? toast.title} role="listitem">
                    <Toast {...toast} onAction={() => onAction?.(toast)} />
                </div>
            ))}
        </div>
    );
}

export default Toast;
