import { type JSX, useEffect, useMemo, useState } from 'react';
import { MouseParallaxChild, MouseParallaxContainer } from 'react-parallax-mouse';
import { useNavigate } from 'react-router';

import { motion } from 'motion/react';

import { sparkleData } from '../../data/sparkleData';

import FlashAnim from '../../components/FlashAnim/FlashAnim';
import Sparkle from '../../components/Sparkle/Sparkle';
import TeleportModal from '../../components/TeleportModal/TeleportModal';

import teleportSound from '../../assets/sounds/teleport_2.mp3';
import { useSound } from '../../hooks/useSound';
import LoadingPage from '../LoadingPage/LoadingPage';
import './starsPage.scss';

const StarsPage = (): JSX.Element => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pendingLocation, setPendingLocation] = useState<string | null>(null);
  const navigate = useNavigate();
  const { play: teleport } = useSound(teleportSound, 0.25);

  const handleTeleport = (location: string) => {
    setIsModalOpen(false);
    setPendingLocation(location);
  };

  const memoizedSparkles = useMemo(
    () =>
      sparkleData.map((sparkle, i) => (
        <Sparkle key={i} width={sparkle.width} height={sparkle.height} />
      )),
    [],
  );

  useEffect(() => {
    teleport();
  }, []);

  return (
    <motion.div
      className="stars-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.2 } }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
    >
      <FlashAnim />
      <MouseParallaxContainer
        globalFactorX={0.1}
        globalFactorY={0.1}
        containerStyle={{ width: '100%', height: '100%' }}
        className="sparkles-container"
      >
        <MouseParallaxChild factorX={0.8} factorY={0.8} className="sparkles">
          {memoizedSparkles}
        </MouseParallaxChild>
        <div className="stars-page-title-block">
          <MouseParallaxChild factorX={0.3} factorY={0.3}>
            <motion.div
              className="stars-page-title"
              initial={{ opacity: 0, y: '-200%' }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: 1, delay: 1 },
              }}
              viewport={{ once: true, amount: 0.1 }}
            >
              <h1>Программа "Звёзды сияют"</h1>
            </motion.div>
          </MouseParallaxChild>
          <TeleportModal
            isOpen={isModalOpen}
            onOpen={() => setIsModalOpen(true)}
            onClose={() => setIsModalOpen(false)}
            onTeleport={handleTeleport}
          />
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
      </MouseParallaxContainer>
    </motion.div>
  );
};

export default StarsPage;
