import { type JSX, useState } from 'react';
import { MouseParallaxChild, MouseParallaxContainer } from 'react-parallax-mouse';
import { useNavigate } from 'react-router';

import { motion } from 'motion/react';

import TeleportModal from '../../components/TeleportModal/TeleportModal';

import LoadingPage from '../LoadingPage/LoadingPage';
import './resultsPageStyles.scss';

const ResultsPage = ({ title }: { title: string }): JSX.Element => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pendingLocation, setPendingLocation] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleTeleport = (location: string) => {
    setIsModalOpen(false);
    setPendingLocation(location);
  };

  return (
    <motion.div
      className="results-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.2 } }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
    >
      <MouseParallaxContainer
        globalFactorX={0.1}
        globalFactorY={0.1}
        containerStyle={{ width: '100%', height: '100%' }}
        className="results-container"
      >
        <div className="results-page-title-block">
          <MouseParallaxChild factorX={0.3} factorY={0.3}>
            <motion.div
              className="results-page-title"
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: 1,
                scale: 1,
                transition: { duration: 1 },
              }}
              viewport={{ once: true, amount: 0.1 }}
            >
              <h1>{title}</h1>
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

export default ResultsPage;
