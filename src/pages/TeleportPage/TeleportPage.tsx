import { type JSX, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';

import FlashAnim from '../../components/FlashAnim/FlashAnim';
import TeleportModal from '../../components/TeleportModal/TeleportModal';

import bgVideo from '../../assets/videos/teleport-page/bg.mp4';
import teleportVideo from '../../assets/videos/teleport-page/teleport.webm';
import LoadingPage from '../LoadingPage/LoadingPage';
import './teleportPage.scss';

const TeleportPage = (): JSX.Element => {
  const blockRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [pendingLocation, setPendingLocation] = useState<string | null>(null);
  const navigate = useNavigate();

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

  const handleTeleport = (location: string) => {
    setIsModalOpen(false);
    setPendingLocation(location);
  };

  return (
    <div className="teleport-page">
      <FlashAnim />
      <div className="teleport-page-content">
        <TeleportModal
          isOpen={isModalOpen}
          onOpen={() => setIsModalOpen(true)}
          onClose={() => setIsModalOpen(false)}
          onTeleport={handleTeleport}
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
          <div className="layers__item smoke"></div>
        </section>
      </div>
      {pendingLocation && (
        <div className="loading-overlay">
          <LoadingPage
            location={pendingLocation}
            onComplete={() => {
              navigate(`/${pendingLocation}`, { replace: true });
            }}
          />
        </div>
      )}
    </div>
  );
};

export default TeleportPage;
