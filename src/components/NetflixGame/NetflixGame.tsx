import { useState } from 'react';
import { useLoaderData } from 'react-router';
import type { JSX } from 'react/jsx-runtime';

import { motion } from 'motion/react';

import type { netflixInterface } from '../../interfaces/netflixInterface';

import VideoPlayer from '../VideoPlayer/VideoPlayer';
import './netflixGame.scss';

const cardVariants = {
  hidden: { scale: 0 },
  visible: {
    scale: 1,
    transition: { duration: 0.5, delay: 1 },
  },
  rest: {
    scale: 1,
    transition: { duration: 0.5, delay: 0 },
  },
  hover: {
    scale: 1.08,
    transition: { duration: 0.5, delay: 0 },
  },
};

const NetflixGame = (): JSX.Element => {
  const [appeared, setAppeared] = useState(false);
  const cards = useLoaderData() as netflixInterface[];
  const [fullscreen, setFullscreen] = useState<netflixInterface | null>(null);

  const handleOpenFullscreen = (card: netflixInterface) => {
    console.log(card);
    setFullscreen(card);
  };

  const closeFullscreen = () => {
    setFullscreen(null);
  };

  return (
    <div className="netflix-game-container">
      <div className="netflix-game-cards">
        {cards.map((card) => (
          <motion.div
            key={card.id}
            className="netflix-game-card"
            variants={cardVariants}
            initial="hidden"
            animate={appeared ? 'rest' : 'visible'}
            onAnimationComplete={() => setAppeared(true)}
            whileHover="hover"
            whileTap={{ scale: 0.8 }}
            onClick={() => handleOpenFullscreen(card)}
          />
        ))}
      </div>
      {fullscreen && (
        <div
          className="netflix-game-overlay"
          onClick={closeFullscreen}
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen image"
        >
          <VideoPlayer url={fullscreen.url} />
        </div>
      )}
    </div>
  );
};

export default NetflixGame;
