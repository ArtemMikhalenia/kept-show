import { useEffect, useRef, useState, type JSX } from 'react';

import './teleportPage.scss';

import teleportVideo from '../../assets/videos/teleport-page/teleport.webm';
import bgVideo from '../../assets/videos/teleport-page/bg.mp4';
// import AI from '../../components/AI/AI';
import TeleportModal from '../../components/TeleportModal/TeleportModal';

const TeleportPage = (): JSX.Element => {
  const blockRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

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
    <div className="teleport-page">
      <div className="teleport-page-content">
        {/* <AI onClick={() => setIsModalOpen(true)} /> */}
        <TeleportModal
          isOpen={isModalOpen}
          onOpen={() => setIsModalOpen(true)}
          onClose={() => setIsModalOpen(false)}
        />
      </div>
      <div className="layers" ref={blockRef}>
        <section className="layers-container">
          <div className="layers__item teleport-background">
            <video
              src={bgVideo}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              onLoadedMetadata={(e) => {
                e.currentTarget.playbackRate = 0.6;
              }}
            />
          </div>
          <div className="layers__item table1"></div>
          <div className="layers__item teleport">
            <video src={teleportVideo} autoPlay loop muted playsInline preload="auto" />
          </div>
          <div className="layers__item table3"></div>
          <div className="layers__item table2"></div>
        </section>
      </div>
    </div>
  );
};

export default TeleportPage;
