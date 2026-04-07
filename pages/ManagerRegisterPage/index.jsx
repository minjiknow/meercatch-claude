import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './style.css';
import DesktopLayout from '../../layout/DesktopLayout';
import WindowFrame from '../../components/WindowFrame';

const SCHOOL_TYPES = ['초등학교', '중학교', '고등학교', '특수학교'];
const SCHOOLS = {
  초등학교: ['서울초등학교', '한강초등학교', '남산초등학교'],
  중학교: ['서울중학교', '한강중학교', '남산중학교'],
  고등학교: ['서울고등학교', '한강고등학교', '남산고등학교'],
  특수학교: ['서울특수학교'],
};
const GRADES = ['1학년', '2학년', '3학년', '4학년', '5학년', '6학년'];
const CLASSES = Array.from({ length: 20 }, (_, i) => `${i + 1}반`);

export default function ManagerRegisterPage() {
  const navigate = useNavigate();
  const [schoolType, setSchoolType] = useState('');
  const [school, setSchool] = useState('');
  const [grade, setGrade] = useState('');
  const [cls, setCls] = useState('');
  const [number, setNumber] = useState('');
  const [schoolTypeOpen, setSchoolTypeOpen] = useState(false);
  const [schoolOpen, setSchoolOpen] = useState(false);
  const [gradeOpen, setGradeOpen] = useState(false);
  const [clsOpen, setClsOpen] = useState(false);

  const schoolTypeRef = useRef(null);
  const schoolRef = useRef(null);
  const gradeRef = useRef(null);
  const clsRef = useRef(null);
  const isAnyDropdownOpen = schoolTypeOpen || schoolOpen || gradeOpen || clsOpen;

  const isValid = schoolType && school && grade && cls && number;

  useEffect(() => {
    const handleOutside = (e) => {
      if (schoolTypeRef.current && !schoolTypeRef.current.contains(e.target)) setSchoolTypeOpen(false);
      if (schoolRef.current && !schoolRef.current.contains(e.target)) setSchoolOpen(false);
      if (gradeRef.current && !gradeRef.current.contains(e.target)) setGradeOpen(false);
      if (clsRef.current && !clsRef.current.contains(e.target)) setClsOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSchoolTypeSelect = (type) => {
    setSchoolType(type);
    setSchool('');
    setSchoolTypeOpen(false);
  };

  return (
    <DesktopLayout>
      <div className="l-center">
        <WindowFrame step={4} total={5} size="md" allowBodyOverflow={isAnyDropdownOpen}>
          <div className="mgrRegBody">
            <div className="mgrRegHeader">
              <button type="button" className="mgrRegBack" onClick={() => navigate('/mode')} aria-label="뒤로가기">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div>
                <h2 className="modeTitle">학생 정보 등록</h2>
                <p className="modeDesc">학생의 정보를 입력해주세요</p>
              </div>
            </div>

            <div className={`mgrRegContent c-scrollbar c-scrollbar-edge${isAnyDropdownOpen ? ' is-dropdown-open' : ''}`}>
              <form id="mgrRegForm" className="mgrRegForm" onSubmit={(e) => { e.preventDefault(); if (isValid) navigate('/manager-dashboard'); }}>

                <div className="input">
                  <label className="inputLabel">학교 종류 <span className="is-required">*</span></label>
                  <div className={`dropbox${schoolTypeOpen ? ' is-open' : ''}`} ref={schoolTypeRef}>
                    <button type="button" className="dropbox-toggle" onClick={() => setSchoolTypeOpen((p) => !p)}>
                      <p className={`selected-text${!schoolType ? ' is-placeholder' : ''}`}>
                        {schoolType || '학교 종류를 선택해주세요'}
                      </p>
                      <svg className="dropbox-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    <ul className="dropbox-option" role="listbox">
                      {SCHOOL_TYPES.map((t) => (
                        <li key={t} className={schoolType === t ? 'is-selected' : ''} role="option">
                          <button type="button" className="option-text" onClick={() => handleSchoolTypeSelect(t)}>{t}</button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="input">
                  <label className="inputLabel">학교 <span className="is-required">*</span></label>
                  <div className={`dropbox${schoolOpen ? ' is-open' : ''}${!schoolType ? ' is-disabled' : ''}`} ref={schoolRef}>
                    <button type="button" className="dropbox-toggle" onClick={() => schoolType && setSchoolOpen((p) => !p)} disabled={!schoolType}>
                      <p className={`selected-text${!school ? ' is-placeholder' : ''}`}>
                        {school || '학교를 선택해주세요'}
                      </p>
                      <svg className="dropbox-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    <ul className="dropbox-option" role="listbox">
                      {(SCHOOLS[schoolType] || []).map((s) => (
                        <li key={s} className={school === s ? 'is-selected' : ''} role="option">
                          <button type="button" className="option-text" onClick={() => { setSchool(s); setSchoolOpen(false); }}>{s}</button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="input">
                  <label className="inputLabel">학년 · 반 · 번호 <span className="is-required">*</span></label>
                  <div className="mgrRegRow">
                    <div className="mgrRegRowItem">
                      <span className="mgrRegRowLabel">학년</span>
                      <div className={`dropbox mgrRegDropbox${gradeOpen ? ' is-open' : ''}`} ref={gradeRef}>
                        <button type="button" className="dropbox-toggle" onClick={() => setGradeOpen((p) => !p)}>
                          <p className={`selected-text${!grade ? ' is-placeholder' : ''}`}>{grade || '선택'}</p>
                          <svg className="dropbox-arrow" width="12" height="12" viewBox="0 0 16 16" fill="none">
                            <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                        <ul className="dropbox-option" role="listbox">
                          {GRADES.map((g) => (
                            <li key={g} className={grade === g ? 'is-selected' : ''} role="option">
                              <button type="button" className="option-text" onClick={() => { setGrade(g); setGradeOpen(false); }}>{g}</button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mgrRegRowItem">
                      <span className="mgrRegRowLabel">반</span>
                      <div className={`dropbox mgrRegDropbox${clsOpen ? ' is-open' : ''}`} ref={clsRef}>
                        <button type="button" className="dropbox-toggle" onClick={() => setClsOpen((p) => !p)}>
                          <p className={`selected-text${!cls ? ' is-placeholder' : ''}`}>{cls || '선택'}</p>
                          <svg className="dropbox-arrow" width="12" height="12" viewBox="0 0 16 16" fill="none">
                            <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                        <ul className="dropbox-option" role="listbox">
                          {CLASSES.map((c) => (
                            <li key={c} className={cls === c ? 'is-selected' : ''} role="option">
                              <button type="button" className="option-text" onClick={() => { setCls(c); setClsOpen(false); }}>{c}</button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mgrRegRowItem">
                      <span className="mgrRegRowLabel">번호</span>
                      <input
                        className="inputField mgrRegNumber"
                        type="text"
                        inputMode="numeric"
                        placeholder="번호"
                        value={number}
                        onChange={(e) => setNumber(e.target.value.replace(/\D/g, ''))}
                      />
                    </div>
                  </div>
                </div>
              </form>
            </div>

            <div className="modeFooter">
              <button
                type="submit"
                form="mgrRegForm"
                className={`btn is-primary w-full h-md${!isValid ? ' is-disabled' : ''}`}
                disabled={!isValid}
              >
                등록 완료 -&gt;
              </button>
            </div>
          </div>
        </WindowFrame>
      </div>
    </DesktopLayout>
  );
}
