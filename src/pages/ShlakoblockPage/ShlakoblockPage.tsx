import { useEffect } from 'react';
import { Link } from 'react-router';
import type { JSX } from 'react/jsx-runtime';

import { motion } from 'motion/react';

import FlashAnim from '../../components/FlashAnim/FlashAnim';

import teleportSound from '../../assets/sounds/teleport_2.mp3';
import { useSound } from '../../hooks/useSound';
import './shlakoblockPage.scss';

const ShlakoblockPage = (): JSX.Element => {
  const { play: teleport } = useSound(teleportSound, 0.25);

  useEffect(() => {
    teleport();
  }, []);
  return (
    <div className="shlakoblock-page">
      <FlashAnim />
      <div className="shlakoblock-page-content">
        <motion.div
          className="shlakoblock-game-btn-wrap"
          initial={{ scale: 0 }}
          animate={{
            scale: 1,
            transition: { duration: 2, delay: 2 },
          }}
          whileTap={{ scale: 0.9 }}
        >
          <Link to={'/shlakoblock/game'} className="shlakoblock-game-btn">
            <span className="shlakoblock-game-btn-title">
              <span className="neon-sign__sub">Запустить Эксперимент 13</span>
              <span className="neon-sign__main">ШЛАКОБЛОКУНЬ</span>
            </span>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default ShlakoblockPage;
