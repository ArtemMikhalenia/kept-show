import { useEffect, useRef } from 'react';
import type { JSX } from 'react/jsx-runtime';

import bgVideo from '../../assets/videos/start-page/bg.mp4';
import Snowfall from 'react-snowfall';

import CyberBtn from '../../components/CyberBtn/CyberBtn';
import './startPage.scss';

const StartPage = (): JSX.Element => {
  const blockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = blockRef.current;

    if (!el) return;

    const handleMouseMove = (e: MouseEvent) => {
      el.style.setProperty('--move-x', `${(e.clientX - window.innerWidth / 2) * -0.0025}deg`);
      el.style.setProperty('--move-y', `${(e.clientY - window.innerHeight / 2) * 0.01}deg`);
    };
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="start-page">
      <div className="start-page-content">
        <span></span>
        <h1 className="main-title" data-text="VPN.Живи.FM">
          <span className="vpn">VPN.</span>
          <span className="zhivi">Живи.</span>
          <span className="fm">FM</span>
        </h1>
        <CyberBtn link={'teleport'} title={'Лаборатория ADC'} />
      </div>
      <div className="layers" ref={blockRef}>
        <section className="layers-container">
          <div className="layers__item start-background">
            <video src={bgVideo} autoPlay loop muted playsInline preload="auto" />
          </div>
        </section>
      </div>
      <Snowfall
        color="rgba(255,255,255,0.6)"
        snowflakeCount={200}
        speed={[1, 5]}
        radius={[2, 3]}
        style={{ zIndex: 2 }}
      />
    </div>
  );
};

export default StartPage;
