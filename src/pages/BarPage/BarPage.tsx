import { useEffect, useMemo } from 'react';
import { Link } from 'react-router';
import type { JSX } from 'react/jsx-runtime';

import { motion } from 'motion/react';

import { sparkleData } from '../../data/sparkleData';

import FlashAnim from '../../components/FlashAnim/FlashAnim';
import Sparkle from '../../components/Sparkle/Sparkle';

import teleportSound from '../../assets/sounds/teleport_2.mp3';
import { useSound } from '../../hooks/useSound';
import './barPage.scss';

const BarPage = (): JSX.Element => {
  const { play: teleport } = useSound(teleportSound, 0.25);

  useEffect(() => {
    teleport();
  }, []);

  const memoizedSparkles = useMemo(
    () =>
      sparkleData.map((sparkle, i) => (
        <Sparkle key={i} width={sparkle.width} height={sparkle.height} />
      )),
    [],
  );

  return (
    <div className="bar-page">
      <FlashAnim />
      <div className="bar-page-content">
        <div className="sparkles-container">{memoizedSparkles}</div>

        <motion.div
          className="start-bar-game-btn-wrap"
          initial={{ scale: 0, y: '-100%' }}
          animate={{
            scale: 1,
            y: '0%',
            transition: { duration: 1, delay: 2 },
          }}
          whileTap={{ scale: 0.9 }}
        >
          <Link to={'/bar/game'} className="start-bar-game-btn">
            Начать игру
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default BarPage;
