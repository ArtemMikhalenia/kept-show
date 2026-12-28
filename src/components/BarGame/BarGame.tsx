import { EffectFlip, Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { type JSX, useEffect, useRef, useState } from 'react';
import { MouseParallaxChild, MouseParallaxContainer } from 'react-parallax-mouse';
import { useLoaderData } from 'react-router';

import { motion } from 'motion/react';

import type {
  BarInterface,
  BarSlideProps,
  IngredientsInterface,
} from '../../interfaces/barInterface';

import barMenu from '../../assets/images/bar-game/bar_menu.webp';
import shakerImg from '../../assets/images/bar-game/shaker.webp';
import shakerSound from '../../assets/sounds/bar-page/shaker.mp3';
import { useSound } from '../../hooks/useSound';
import './barGame.scss';

export const BarGameSlide = ({ level, isActive, playShaker }: BarSlideProps): JSX.Element => {
  const [showAnswer, setShowAnswer] = useState(false);
  const [cardsFly, setCardsFly] = useState(false);
  const [showShaker, setShowShaker] = useState(false);

  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };
  }, [isActive]);

  const checkAnswer = (): void => {
    if (!isActive || cardsFly) return;

    setCardsFly(true);
    const showTimer = window.setTimeout(() => {
      setShowShaker(true);
      playShaker();
      const hideTimer = window.setTimeout(() => {
        setShowShaker(false);
        setShowAnswer(true);
      }, 5500);

      timersRef.current.push(hideTimer);
    }, 1000);

    timersRef.current.push(showTimer);
  };

  return (
    <div className="bar-slider">
      <MouseParallaxChild
        factorX={0.2}
        factorY={0.2}
        style={{ height: '100%' }}
        className="grid-container"
      >
        <div className="bar-ingredients">
          {level.ingredients.map((ingredient: IngredientsInterface, i: number) => (
            <motion.div
              className="bar-ingredient-anim"
              key={i}
              initial={{
                scale: 0,
                opacity: 0,
              }}
              animate={
                isActive
                  ? {
                      scale: 1,
                      opacity: 1,
                      transition: { duration: 0.5, delay: +`${i}` * 0.25 },
                    }
                  : {
                      scale: 0,
                      opacity: 0,
                    }
              }
            >
              <img
                className={`bar-ingredient ${cardsFly ? 'active' : ''}`}
                src={ingredient.src}
                alt="bar-ingredient"
              />
            </motion.div>
          ))}
        </div>
        <div className="bar-answer">
          <motion.img
            initial={{ scale: 0 }}
            animate={{
              scale: 1,
              transition: { duration: 1, delay: 1 },
            }}
            className="bar-menu-img"
            src={barMenu}
            alt="bar-menu-img"
          />
          <motion.div
            className={`bar-answer-btn-wrap ${cardsFly ? 'hidden' : ''}`}
            initial={{ scale: 0 }}
            animate={{
              scale: 1,
              transition: { duration: 1, delay: 2 },
            }}
          >
            <motion.button
              className="bar-answer-btn"
              whileTap={{ scale: 0.9 }}
              onClick={checkAnswer}
            >
              Смешать ингредиенты
            </motion.button>
          </motion.div>
          <div className={`bar-answer-content ${showAnswer ? 'active' : ''}`}>
            <img className="bar-answer-img" src={level.answerImg} alt="bar-answer-img" />
            <p className="bar-answer-text">{level.answerText}</p>
          </div>
          <motion.img
            className={`shaker-img ${showShaker ? 'shaking' : ''}`}
            src={shakerImg}
            alt="shaker"
          />
        </div>
      </MouseParallaxChild>
    </div>
  );
};

const BarGame = (): JSX.Element => {
  const barCard = useLoaderData() as BarInterface[];
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const { play: playShaker } = useSound(shakerSound, 0.25);

  return (
    <div className="bar-game-container">
      <Swiper
        className="swiper-bar"
        effect={'flip'}
        grabCursor={true}
        modules={[EffectFlip, Keyboard]}
        centeredSlides={true}
        flipEffect={{
          slideShadows: false,
        }}
        keyboard={{
          enabled: true,
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
      >
        {barCard.map((level: BarInterface, index: number): JSX.Element => (
          <SwiperSlide key={level.lvl}>
            <MouseParallaxContainer
              globalFactorX={0.1}
              globalFactorY={0.1}
              containerStyle={{ height: '100%' }}
            >
              <BarGameSlide
                level={level}
                isActive={index === activeIndex}
                playShaker={playShaker}
              />
            </MouseParallaxContainer>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default BarGame;
