import { useEffect, useState } from 'react';
import { BsMusicPlayer } from 'react-icons/bs';
import { MouseParallaxChild, MouseParallaxContainer } from 'react-parallax-mouse';
import { Link } from 'react-router';
import type { JSX } from 'react/jsx-runtime';

import { motion } from 'motion/react';

import FlashAnim from '../../components/FlashAnim/FlashAnim';

import teleportSound from '../../assets/sounds/teleport_2.mp3';
import { useSound } from '../../hooks/useSound';
import './musicPage.scss';

const btnVariants = {
  hidden: { x: '200%' },
  visible: {
    x: 0,
    transition: { duration: 0.5, delay: 2 },
  },
  rest: {
    x: 0,
    transition: { duration: 0.5, delay: 0 },
  },
  hover: {
    x: 0,
    transition: { duration: 0.5, delay: 0 },
  },
};

const MusicPage = (): JSX.Element => {
  const [appeared, setAppeared] = useState(false);
  const { play: teleport } = useSound(teleportSound, 0.25);

  useEffect(() => {
    teleport();
  }, []);

  return (
    <div className="music-page">
      <FlashAnim />
      <MouseParallaxContainer
        globalFactorX={0.1}
        globalFactorY={0.1}
        className="music-page-content"
      >
        <MouseParallaxChild factorX={0.3} factorY={0.3}>
          <motion.div
            variants={btnVariants}
            initial="hidden"
            animate={appeared ? 'rest' : 'visible'}
            onAnimationComplete={() => setAppeared(true)}
            whileHover="hover"
            whileTap={{ scale: 0.7 }}
            className="music-game-btn-wrap"
          >
            <Link to={'/music/round1'} className="music-game-btn">
              <BsMusicPlayer size={70} color="#ff2a6d" />
            </Link>
          </motion.div>
        </MouseParallaxChild>
        <div></div>
      </MouseParallaxContainer>
    </div>
  );
};

export default MusicPage;
