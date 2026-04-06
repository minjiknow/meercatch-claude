import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './style.css';
import DesktopLayout from '../../layout/DesktopLayout';
import WindowFrame from '../../components/WindowFrame';

const DISTRICT_LIST = ['서울특별시교육청', '부산광역시교육청', '대구광역시교육청', '인천광역시교육청', '광주광역시교육청', '대전광역시교육청', '울산광역시교육청', '경기도교육청'];
const PROTOCOL_LIST = [
  { value: 'https://', label: 'https' },
  { value: 'http://', label: 'http' },
];

export default function AddressPage() {
  const navigate = useNavigate();
  const [districtOpen, setDistrictOpen] = useState(false);
  const [protocolOpen, setProtocolOpen] = useState(false);
  const [district, setDistrict] = useState('');
  const [protocol, setProtocol] = useState(PROTOCOL_LIST[0].value);
  const [serverUrl, setServerUrl] = useState('');
  const districtRef = useRef(null);
  const protocolRef = useRef(null);

  const isValid = district && serverUrl;

  useEffect(() => {
    const handleOutside = (e) => {
      if (districtRef.current && !districtRef.current.contains(e.target)) setDistrictOpen(false);
      if (protocolRef.current && !protocolRef.current.contains(e.target)) setProtocolOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValid) navigate('/mode');
  };

  return (
    <DesktopLayout>
      <div className="l-center">
        <WindowFrame step={2} total={5} size="md">
          <div className="addressBody">
            <div className="modeHeader">
              <h2 className="modeTitle">서버 주소 등록</h2>
              <p className="modeDesc">서버 주소를 입력해주세요.</p>
            </div>

            <div className="addressContent">
              <form id="addressForm" className="addressForm" onSubmit={handleSubmit}>
                <div className="input">
                  <label className="inputLabel">
                    교육청 선택 <span className="is-required">*</span>
                  </label>
                  <div className={`dropbox${districtOpen ? ' is-open' : ''}`} ref={districtRef}>
                    <button
                      type="button"
                      className="dropbox-toggle"
                      onClick={() => setDistrictOpen((p) => !p)}
                      aria-haspopup="listbox"
                      aria-expanded={districtOpen}
                    >
                      <p className={`selected-text${!district ? ' is-placeholder' : ''}`}>
                        {district || '교육청을 선택해주세요'}
                      </p>
                      <svg className="dropbox-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    <ul className="dropbox-option" role="listbox">
                      {DISTRICT_LIST.map((opt) => (
                        <li key={opt} className={district === opt ? 'is-selected' : ''} role="option" aria-selected={district === opt}>
                          <button type="button" className="option-text" onClick={() => { setDistrict(opt); setDistrictOpen(false); }}>
                            {opt}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="input">
                  <label className="inputLabel" htmlFor="serverInput">
                    서버 주소 등록 <span className="is-required">*</span>
                  </label>
                  <div className="inputGroup">
                    <div className={`inputGroup-protocol dropbox${protocolOpen ? ' is-open' : ''}`} ref={protocolRef}>
                      <button
                        type="button"
                        className="dropbox-toggle inputGroup-protocolToggle"
                        onClick={() => setProtocolOpen((p) => !p)}
                        aria-haspopup="listbox"
                        aria-expanded={protocolOpen}
                      >
                        <p className="selected-text">{PROTOCOL_LIST.find((item) => item.value === protocol)?.label ?? 'https'}</p>
                        <svg className="dropbox-arrow" width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      <ul className="dropbox-option" role="listbox">
                        {PROTOCOL_LIST.map((opt) => (
                          <li key={opt.value} className={protocol === opt.value ? 'is-selected' : ''} role="option" aria-selected={protocol === opt.value}>
                            <button type="button" className="option-text" onClick={() => { setProtocol(opt.value); setProtocolOpen(false); }}>
                              {opt.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <input
                      id="serverInput"
                      className="inputField inputGroup-field"
                      type="text"
                      placeholder="서버 주소 입력"
                      value={serverUrl}
                      onChange={(e) => setServerUrl(e.target.value)}
                      autoComplete="off"
                    />
                  </div>
                </div>
              </form>

              <div className="modeFooter addressFooter">
                <button
                  type="submit"
                  form="addressForm"
                  className={`btn is-primary w-full h-md${!isValid ? ' is-disabled' : ''}`}
                  disabled={!isValid}
                >
                  다음단계 -&gt;
                </button>
              </div>
            </div>
          </div>
        </WindowFrame>
      </div>
    </DesktopLayout>
  );
}
