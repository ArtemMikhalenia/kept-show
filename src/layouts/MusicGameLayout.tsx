import { MouseParallaxChild, MouseParallaxContainer } from 'react-parallax-mouse';
import { Link, useMatches } from 'react-router';

import { motion } from 'motion/react';

import heartRound5 from '../assets/images/music-game/blitz/heart5.webp';
import musicRound5Bg from '../assets/images/music-game/blitz/title.webp';
import heartRound2 from '../assets/images/music-game/fact-check/heart2.webp';
import musicRound2Bg from '../assets/images/music-game/fact-check/title.webp';
import interImg from '../assets/images/music-game/interference.webp';
import heartRound1 from '../assets/images/music-game/music-timeline/heart1.webp';
import musicRound1Bg from '../assets/images/music-game/music-timeline/title.webp';
import heartRound3 from '../assets/images/music-game/prank/heart3.webp';
import musicRound3Bg from '../assets/images/music-game/prank/title.webp';
import heartRound4 from '../assets/images/music-game/synth/heart4.webp';
import musicRound4Bg from '../assets/images/music-game/synth/title.webp';
import './musicGameLayout.scss';

type RoundConfig = {
  bg: string;
  heart: string;
  next: string;
};

const ROUND_CONFIG: Record<string, RoundConfig> = {
  round1: {
    bg: musicRound1Bg,
    heart: heartRound1,
    next: 'game',
  },
  round2: {
    bg: musicRound2Bg,
    heart: heartRound2,
    next: 'game',
  },
  round3: {
    bg: musicRound3Bg,
    heart: heartRound3,
    next: 'game',
  },
  round4: {
    bg: musicRound4Bg,
    heart: heartRound4,
    next: 'game',
  },
  round5: {
    bg: musicRound5Bg,
    heart: heartRound5,
    next: 'instruction',
  },
};

const DEFAULT_ROUND = 'round1';

const MusicGameLayout = () => {
  const matches = useMatches();

  const roundMatch = [...matches]
    .reverse()
    .find((m) => typeof m.id === 'string' && m.id in ROUND_CONFIG);

  const roundId = roundMatch?.id ?? DEFAULT_ROUND;
  const config = ROUND_CONFIG[roundId];

  return (
    <MouseParallaxContainer
      className="music-round-container"
      globalFactorX={0.1}
      globalFactorY={0.1}
    >
      <MouseParallaxChild factorX={0.2} factorY={0.2} className="round-title-section">
        <motion.img
          className="round-title-img"
          src={config.bg}
          alt="title"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1, transition: { delay: 1, duration: 1 } }}
        />
        <MouseParallaxChild factorX={0.5} factorY={0.5} className="interference left">
          <motion.img
            src={interImg}
            alt="interference"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1, transition: { delay: 2, duration: 1 } }}
          />
        </MouseParallaxChild>
        <MouseParallaxChild factorX={0.3} factorY={0.3} className="interference right">
          <motion.img
            src={interImg}
            alt="interference"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1, transition: { delay: 3, duration: 1 } }}
          />
        </MouseParallaxChild>
        <MouseParallaxChild factorX={0.3} factorY={0.3} className="heart-link">
          <Link to={config.next}>
            <motion.img
              src={config.heart}
              alt="heart"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1, transition: { delay: 2, duration: 1 } }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            />
          </Link>
        </MouseParallaxChild>
      </MouseParallaxChild>
    </MouseParallaxContainer>
  );
};

export default MusicGameLayout;
