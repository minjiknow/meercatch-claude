import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './style.css';
import DesktopLayout from '../../layout/DesktopLayout';
import WindowFrame from '../../components/WindowFrame';
import meercatImg from '../../assets/images/meercat.svg';

export default function SplashPage() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => navigate('/address'), 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 5 ? 5 : prev + 1));
    }, 550);

    return () => clearInterval(interval);
  }, []);

  return (
    <DesktopLayout>
      <div className="l-center">
        <WindowFrame step={1} total={5}>
          <div className="splashBody">
            <div className="splashImgWrap">
              <img src={meercatImg} alt="Meercat.ch 캐릭터" className="splashImg" />
            </div>
            <p className="splashBrand">meerCat™</p>
            <p className="splashDesc">학생 안전 콘텐츠 보호</p>
            <div className="splashLoadingRow">
              <span className="c-spinner" aria-label="로딩 중"></span>
              <span className="splashLoadingText">Loading...({progress}/5)</span>
            </div>
          </div>
        </WindowFrame>
      </div>
    </DesktopLayout>
  );
}
