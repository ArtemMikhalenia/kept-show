import { Link } from 'react-router';
import type { JSX } from 'react/jsx-runtime';

import { motion } from 'motion/react';

import FlashAnim from '../../components/FlashAnim/FlashAnim';

import tpImg from '../../assets/videos/shlakoblock-page/bg-btn.webm';
import './shlakoblockPage.scss';

const ShlakoblockPage = (): JSX.Element => {
  return (
    <div className="shlakoblock-page">
      <FlashAnim />
      <div className="shlakoblock-page-content">
        <motion.div className="shlakoblock-game-btn-wrap">
          <Link to={'/shlakoblock/game'} className="shlakoblock-game-btn">
            <video src={tpImg} autoPlay loop muted playsInline preload="auto" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default ShlakoblockPage;
