import { useEffect, useState } from 'react';
import { MouseParallaxChild, MouseParallaxContainer } from 'react-parallax-mouse';
import { Link } from 'react-router';
import type { JSX } from 'react/jsx-runtime';

import { motion } from 'motion/react';

import FlashAnim from '../../components/FlashAnim/FlashAnim';

import cardImg from '../../assets/images/backgrounds/price-check-page/price-check-card.webp';
import teleportSound from '../../assets/sounds/teleport_2.mp3';
import { useSound } from '../../hooks/useSound';
import './priceCheckPage.scss';

const btnVariants = {
  hidden: { scale: 0 },
  visible: {
    scale: 0.8,
    transition: { duration: 0.5, delay: 1 },
  },
  rest: {
    scale: 0.8,
    transition: { duration: 0.5, delay: 0 },
  },
  hover: {
    scale: 0.9,
    transition: { duration: 0.5, delay: 0 },
  },
};

const PriceCheckPage = (): JSX.Element => {
  const [appeared, setAppeared] = useState(false);
  const { play: teleport } = useSound(teleportSound, 0.25);

  useEffect(() => {
    teleport();
  }, []);

  return (
    <div className="price-check-page">
      <FlashAnim />
      <MouseParallaxContainer
        globalFactorX={0.1}
        globalFactorY={0.1}
        className="price-check-page-content"
      >
        <MouseParallaxChild factorX={0.3} factorY={0.3}>
          <motion.div
            variants={btnVariants}
            initial="hidden"
            animate={appeared ? 'rest' : 'visible'}
            onAnimationComplete={() => setAppeared(true)}
            whileHover="hover"
            whileTap={{ scale: 0.7 }}
            className="price-check-game-btn-wrap"
          >
            <Link to={'/price-check/game'} className="price-check-game-btn">
              <img src={cardImg} alt="price-check-game-btn-img" />
            </Link>
          </motion.div>
        </MouseParallaxChild>
      </MouseParallaxContainer>
    </div>
  );
};

export default PriceCheckPage;
