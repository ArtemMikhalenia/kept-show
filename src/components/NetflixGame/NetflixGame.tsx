// import { useState } from 'react';
// import { MouseParallaxChild, MouseParallaxContainer } from 'react-parallax-mouse';
// import { useLoaderData } from 'react-router';
import { useState } from 'react';
import type { JSX } from 'react/jsx-runtime';

import { motion } from 'motion/react';

// import type { AIImageInterface } from '../../interfaces/aiErrorInterface';

import './netflixGame.scss';

// type NetflixGameProps = {
//   cards: AIImageInterface[];
//   onOpenFullscreen: (card: AIImageInterface) => void;
//   isActive: boolean;
// };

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
  // const levels = useLoaderData() as AIErrorInterface[];
  // const [activeIndex, setActiveIndex] = useState(0);
  // const [fullscreenImage, setFullscreenImage] = useState<AIImageInterface | null>(null);

  // const [allCards, setAllCards] = useState<AIImageInterface[][]>(() =>
  //   levels.map((level) =>
  //     level.answerImages.map((card) => ({ ...card, status: 'hidden' as const })),
  //   ),
  // );

  // const revealCard = (cardId: string) => {
  //   setAllCards((prev) =>
  //     prev.map((levelCards, levelIdx) =>
  //       levelIdx === activeIndex
  //         ? levelCards.map((c) => (c.id === cardId ? { ...c, status: 'revealed' as const } : c))
  //         : levelCards,
  //     ),
  //   );
  // };

  // const handleOpenFullscreen = (card: AIImageInterface) => {
  //   setFullscreenImage(card);
  // };

  // const closeFullscreen = () => {
  //   if (fullscreenImage) revealCard(fullscreenImage.id);
  //   setFullscreenImage(null);
  // };

  return (
    <div className="netflix-game-container">
      <div className="netflix-game-cards">
        <motion.div
          className="netflix-game-card"
          variants={cardVariants}
          initial="hidden"
          animate={appeared ? 'rest' : 'visible'}
          onAnimationComplete={() => setAppeared(true)}
          whileHover="hover"
          whileTap={{ scale: 0.8 }}
        ></motion.div>
        <div className="netflix-game-card"></div>
        <div className="netflix-game-card"></div>
        <div className="netflix-game-card"></div>
        <div className="netflix-game-card"></div>
        <div className="netflix-game-card"></div>
        <div className="netflix-game-card"></div>
        <div className="netflix-game-card"></div>
        <div className="netflix-game-card"></div>
        <div className="netflix-game-card"></div>
      </div>
      {/* {fullscreenImage && (
        <div
          className="ai-error-game-overlay"
          onClick={closeFullscreen}
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen image"
        >
          <img
            src={fullscreenImage.src}
            alt={`AI Error ${fullscreenImage.id}`}
            className="fullscreen-image"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )} */}
    </div>
  );
};

export default NetflixGame;
