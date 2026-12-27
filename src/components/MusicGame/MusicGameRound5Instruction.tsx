import { MouseParallaxChild, MouseParallaxContainer } from 'react-parallax-mouse';
import { Link } from 'react-router';

import { motion } from 'motion/react';

import heartRound5 from '../../assets/images/music-game/blitz/heart5.webp';
import instructionRound5Bg from '../../assets/images/music-game/blitz/instructions/block.webp';
import interImg from '../../assets/images/music-game/interference.webp';
import './musicGameRound5.scss';

const MusicGameRound5Instruction = () => {
  return (
    <MouseParallaxContainer
      className="music-round-container"
      globalFactorX={0.1}
      globalFactorY={0.1}
    >
      <MouseParallaxChild factorX={0.2} factorY={0.2} className="instruction-title-section">
        <motion.img
          className="instruction-title-img"
          src={instructionRound5Bg}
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
        <MouseParallaxChild factorX={0.3} factorY={0.3} className="instruction-content">
          <motion.p
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1, transition: { delay: 2, duration: 1 } }}
          >
            Каждая следующая мелодия короче предыдущей на 1 секунду
          </motion.p>
          <motion.p
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1, transition: { delay: 3, duration: 1 } }}
          >
            Ставка это "+" возле ответа
          </motion.p>
          <motion.p
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1, transition: { delay: 4, duration: 1 } }}
          >
            Правильный ответ со ставкой - +2 балла
          </motion.p>
          <motion.p
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1, transition: { delay: 5, duration: 1 } }}
          >
            Неправильный ответ со ставкой - -2 балла
          </motion.p>
          <motion.p
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1, transition: { delay: 6, duration: 1 } }}
          >
            Правильный ответ - +1 балл
          </motion.p>
          <motion.p
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1, transition: { delay: 7, duration: 1 } }}
          >
            Неправильный ответ - 0 баллов
          </motion.p>
        </MouseParallaxChild>
        <MouseParallaxChild factorX={0.3} factorY={0.3} className="heart-link">
          <Link to="/music/round5/game">
            <motion.img
              src={heartRound5}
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

export default MusicGameRound5Instruction;
