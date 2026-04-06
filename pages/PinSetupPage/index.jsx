import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './style.css';
import DesktopLayout from '../../layout/DesktopLayout';
import WindowFrame from '../../components/WindowFrame';
import PinDots from '../../components/PinDots';
import NumPad from '../../components/NumPad';
import SuccessIcon from '../../assets/icons/success.svg';

const PIN_LENGTH = 6;

export default function PinSetupPage() {
  const navigate = useNavigate();
  const [pin, setPin] = useState([]);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInput = (key) => {
    if (isSuccess) return;
    setPin((prev) => {
      if (prev.length >= PIN_LENGTH) return prev;
      const next = [...prev, key];
      if (next.length === PIN_LENGTH) {
        setTimeout(() => setIsSuccess(true), 200);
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
      <div className="l-center">
        <WindowFrame step={4} total={5} size="md">
          <div className={`pinBody${isSuccess ? ' is-success' : ''}`}>
            <div className="modeHeader">
              <h2 className="modeTitle">PIN 설정</h2>
              <p className="modeDesc">보안 PIN 6자리를 설정하세요.</p>
            </div>

            <PinDots total={PIN_LENGTH} filled={pin.length} success={isSuccess} />

            {isSuccess ? (
              <div className="pinSuccessMsg">
                <span className="pinSuccessIcon" aria-hidden="true">
                  <img src={SuccessIcon} width={14} height={14} alt="" />
                </span>
                <span className="modeDesc">PIN이 확인 되었습니다.</span>
              </div>
            ) : (
              <NumPad onInput={handleInput} onDelete={handleDelete} onCancel={handleCancel} />
            )}

            {isSuccess && (
              <div className="pinNextWrap modeFooter">
                <button type="button" className="btn is-primary w-full h-md" onClick={() => navigate('/main')}>
                  다음단계 -&gt;
                </button>
              </div>
            )}
          </div>
        </WindowFrame>
      </div>
    </DesktopLayout>
  );
}
