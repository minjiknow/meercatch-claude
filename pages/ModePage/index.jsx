import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './style.css';
import DesktopLayout from '../../layout/DesktopLayout';
import WindowFrame from '../../components/WindowFrame';
import mode1Icon from '../../assets/icons/mode1.svg';
import mode2Icon from '../../assets/icons/mode2.svg';

const MODES = [
  {
    id: 'direct',
    label: '직접 관리',
    desc: '보호자가 직접 단말을 관리합니다.',
    icon: mode1Icon,
  },
  {
    id: 'delegate',
    label: '매니저 관리',
    desc: '학교 담당자가 일괄 관리합니다.',
    icon: mode2Icon,
  },
];

export default function ModePage() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState('direct');

  return (
    <DesktopLayout>
      <div className="l-center">
        <WindowFrame step={3} total={5} size="md">
          <div className="modeBody">
            <div className="modeHeader">
              <h2 className="modeTitle">운영 방식 선택</h2>
              <p className="modeDesc">학생 단말 관리 방식을 선택하세요.</p>
            </div>

            <div className="modeCards">
              {MODES.map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  className={`modeCard${selected === mode.id ? ' is-selected' : ''}`}
                  onClick={() => setSelected(mode.id)}
                >
                  <span className="modeCard-icon" aria-hidden="true">
                    <img src={mode.icon} alt="" />
                  </span>
                  <span className="modeCard-label">{mode.label}</span>
                  <span className="modeCard-desc">{mode.desc}</span>
                </button>
              ))}
            </div>

            <div className="modeFooter">
              <button
                type="button"
                className={`btn is-primary w-full h-md${!selected ? ' is-disabled' : ''}`}
                disabled={!selected}
                onClick={() => {
                  if (!selected) return;
                  navigate(selected === 'delegate' ? '/manager-register' : '/pin');
                }}
              >
                다음단계 -&gt;
              </button>
            </div>
          </div>
        </WindowFrame>
      </div>
    </DesktopLayout>
  );
}
