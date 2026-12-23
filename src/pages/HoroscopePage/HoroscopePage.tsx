import { useState } from 'react';
import { MouseParallaxChild, MouseParallaxContainer } from 'react-parallax-mouse';
import { Link } from 'react-router';
import type { JSX } from 'react/jsx-runtime';

import { motion } from 'motion/react';

import FlashAnim from '../../components/FlashAnim/FlashAnim';

import './horoscopePage.scss';

const btnVariants = {
  hidden: { scale: 0, rotate: -360 },
  visible: {
    rotate: 0,
    scale: 1,
    transition: { duration: 0.5, delay: 1 },
  },
  rest: {
    scale: 0.8,
    rotate: 0,
    transition: { duration: 0.5, delay: 0 },
  },
  hover: {
    scale: 0.9,
    rotate: 0,
    transition: { duration: 0.5, delay: 0 },
  },
};

const HoroscopePage = (): JSX.Element => {
  const [appeared, setAppeared] = useState(false);

  return (
    <div className="horoscope-page">
      <FlashAnim />
      <MouseParallaxContainer
        globalFactorX={0.1}
        globalFactorY={0.1}
        className="horoscope-page-content"
      >
        <MouseParallaxChild factorX={0.3} factorY={0.3}>
          <motion.div
            variants={btnVariants}
            initial="hidden"
            animate={appeared ? 'rest' : 'visible'}
            onAnimationComplete={() => setAppeared(true)}
            whileHover="hover"
            whileTap={{ scale: 0.7 }}
            className="horoscope-game-btn-wrap"
          >
            <Link to={'/horoscope/game'} className="horoscope-game-btn">
              Какое ты блюдо на новогоднем столе?
            </Link>
          </motion.div>
        </MouseParallaxChild>
        <div></div>
      </MouseParallaxContainer>
    </div>
  );
};

export default HoroscopePage;
