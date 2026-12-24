import { useEffect } from 'react';
import { Link } from 'react-router';
import type { JSX } from 'react/jsx-runtime';

import { motion } from 'motion/react';

import FlashAnim from '../../components/FlashAnim/FlashAnim';

import teleportSound from '../../assets/sounds/teleport_2.mp3';
import { useSound } from '../../hooks/useSound';
import './memePage.scss';

const MemePage = (): JSX.Element => {
  const { play: teleport } = useSound(teleportSound, 0.25);

  useEffect(() => {
    teleport();
  }, []);

  return (
    <div className="meme-page">
      <FlashAnim />
      <div className="meme-page-content">
        <motion.div
          className="meme-game-btn-wrap"
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            transition: { duration: 2, delay: 2 },
          }}
          whileTap={{ scale: 0.9 }}
        >
          <Link to={'/meme/game'} className="meme-game-btn">
            <span className="meme-game-btn-title">
              <span className="neon-sign__sub">Which</span>
              <span className="neon-sign__main">meme</span>
              <span className="neon-sign__sub">are you?</span>
            </span>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default MemePage;
