import { Link } from 'react-router';
import type { JSX } from 'react/jsx-runtime';

import { motion } from 'motion/react';

import FlashAnim from '../../components/FlashAnim/FlashAnim';

import './aiErrorPage.scss';

const AIErrorPage = (): JSX.Element => {
  return (
    <div className="ai-error-page">
      <FlashAnim />
      <div className="ai-error-page-content">
        <motion.div
          className="ai-error-game-btn-wrap"
          initial={{ y: '100%' }}
          animate={{
            y: '0%',
            transition: { duration: 1, delay: 2 },
          }}
          whileTap={{ scale: 0.9 }}
        >
          <Link to={'/ai-error/game'} className="ai-error-game-btn">
            <span className="ai-error-game-btn-text">
              KEPT - <br /> NEW YEAR 2?2?
            </span>
            <span className="ai-error-game-btn-subtext">НАЙДИ ОШИБКИ ИИ</span>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default AIErrorPage;
