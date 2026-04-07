import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./style.css";
import DesktopLayout from "../../layout/DesktopLayout";
import WindowFrame from "../../components/WindowFrame";
import PinDots from "../../components/PinDots";
import SuccessIcon from "../../assets/icons/success.svg";

export default function PinSuccessPage() {
    const navigate = useNavigate();

    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            navigate("/main", { replace: true });
        }, 3000);

        return () => {
            window.clearTimeout(timeoutId);
        };
    }, [navigate]);

    return (
        <DesktopLayout>
            <div className="l-center">
                <WindowFrame step={5} total={5} size="md">
                    <div className="pinSuccessPage-body">
                        <div className="modeHeader">
                            <h2 className="modeTitle">PIN 설정 완료</h2>
                            <p className="modeDesc">보안 PIN 설정이 완료되었습니다.</p>
                        </div>

                        <PinDots total={6} filled={6} success />

                        <div className="pinSuccessPage-message">
                            <span className="pinSuccessPage-icon" aria-hidden="true">
                                <img src={SuccessIcon} width={14} height={14} alt="" />
                            </span>
                            <span>PIN이 확인 되었습니다.</span>
                        </div>
                    </div>
                </WindowFrame>
            </div>
        </DesktopLayout>
    );
}
