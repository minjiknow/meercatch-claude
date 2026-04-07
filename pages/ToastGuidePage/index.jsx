import "./style.css";
import DesktopLayout from "../../layout/DesktopLayout";
import { ToastStack, TOAST_PRESET_LIST } from "../../components/Toast";

export default function ToastGuidePage() {
    return (
        <DesktopLayout>
            <div className="toastGuidePage">
                <div className="toastGuidePage-body c-scrollbar">
                    <div className="toastGuidePage-header">
                        <p className="toastGuidePage-eyebrow">Guide</p>
                        <h2 className="toastGuidePage-title">Toast Images</h2>
                    </div>

                    <ToastStack toasts={TOAST_PRESET_LIST} durationMs={null} />
                </div>
            </div>
        </DesktopLayout>
    );
}
