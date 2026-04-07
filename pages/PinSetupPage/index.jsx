import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './style.css';
import DesktopLayout from '../../layout/DesktopLayout';
import WindowFrame from '../../components/WindowFrame';
import PinDots from '../../components/PinDots';
import NumPad from '../../components/NumPad';

const PIN_LENGTH = 6;

export default function PinSetupPage() {
  const navigate = useNavigate();
  const [pin, setPin] = useState([]);

  const handleInput = (key) => {
    setPin((prev) => {
      if (prev.length >= PIN_LENGTH) return prev;
      const next = [...prev, key];
      if (next.length === PIN_LENGTH) {
        setTimeout(() => {
          navigate('/pin-success');
        }, 200);
      }
      return next;
    });
  };

  const handleDelete = () => {
    setPin((prev) => prev.slice(0, -1));
  };

  const handleCancel = () => {
    setPin([]);
  };

  return (
    <DesktopLayout>
      <div className="l-center">
        <WindowFrame step={4} total={5} size="md">
          <div className="pinBody">
            <div className="modeHeader">
              <h2 className="modeTitle">PIN 설정</h2>
              <p className="modeDesc">보안 PIN 6자리를 설정하세요.</p>
            </div>

            <PinDots total={PIN_LENGTH} filled={pin.length} />

            <NumPad onInput={handleInput} onDelete={handleDelete} onCancel={handleCancel} />

          </div>
        </WindowFrame>
      </div>
    </DesktopLayout>
  );
}
