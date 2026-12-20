import { EffectCreative, Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { useState } from 'react';
import { useLoaderData } from 'react-router';
import type { JSX } from 'react/jsx-runtime';

import { motion } from 'motion/react';

import type { ShlakoblockInterface } from '../../interfaces/shlakoblockInterface';

import './shlakoblockGame.scss';

type AIErrorGameSlideProps = {
  cards: ShlakoblockInterface;
  isActive: boolean;
};

const ShlakoblockGameSlide = ({ cards, isActive }: AIErrorGameSlideProps): JSX.Element => {
  return (
    <div className="swiper-shlakoblock-slider">
      <motion.div
        className="swiper-shlakoblock-card"
        id={String(`${cards.id}`)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: isActive ? 1 : 0,
          opacity: isActive ? 1 : 0,
          transition: { duration: 0.5, delay: 0 },
        }}
      >
        {/* <img src={cards.src} alt="shlakoblock-card-img" /> */}
        <video src={cards.src} autoPlay loop muted playsInline preload="auto" />
      </motion.div>
    </div>
  );
};

const ShlakoblockGame = (): JSX.Element => {
  const levels = useLoaderData() as ShlakoblockInterface[];
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="shlakoblock-game-container">
      <Swiper
        className="swiper-shlakoblock-error"
        grabCursor={true}
        effect={'creative'}
        creativeEffect={{
          prev: {
            shadow: true,
            translate: ['-125%', 0, -800],
            rotate: [0, 0, -90],
          },
          next: {
            shadow: true,
            translate: ['125%', 0, -800],
            rotate: [0, 0, 90],
          },
        }}
        modules={[EffectCreative, Keyboard]}
        centeredSlides
        keyboard={{ enabled: true }}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
      >
        {levels.map((_level, index) => (
          <SwiperSlide key={index}>
            {/* <MouseParallaxContainer globalFactorX={0.1} globalFactorY={0.1}> */}
            <ShlakoblockGameSlide cards={_level} isActive={index === activeIndex} />
            {/* </MouseParallaxContainer> */}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ShlakoblockGame;
