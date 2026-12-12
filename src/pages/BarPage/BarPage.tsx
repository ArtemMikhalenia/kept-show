import { useMemo } from 'react';
import type { JSX } from 'react/jsx-runtime';
import { motion } from 'motion/react';
import './barPage.scss';
import { Link } from 'react-router';
import FlashAnim from '../../components/FlashAnim/FlashAnim';
import { sparkleData } from '../../data/sparkleData';
import Sparkle from '../../components/Sparkle/Sparkle';

const BarPage = (): JSX.Element => {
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
