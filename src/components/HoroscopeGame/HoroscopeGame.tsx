import { EffectCreative, Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { useState } from 'react';
import { MouseParallaxChild, MouseParallaxContainer } from 'react-parallax-mouse';
import { useLoaderData } from 'react-router';
import type { JSX } from 'react/jsx-runtime';

import { motion } from 'motion/react';

import type { HoroscopeSlideData, HoroscopeSlideProps } from '../../interfaces/horoscopeInterface';

import './horoscopeGame.scss';

const HoroscopeGameSlide = ({ sources, isActive }: HoroscopeSlideProps): JSX.Element => {
  return (
    <div className="swiper-horoscope-slider">
      <motion.div
        className="swiper-horoscope-card"
        id={String(`${sources.slide}`)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: isActive ? 1 : 0,
          opacity: isActive ? 1 : 0,
          transition: { duration: 0.5 },
        }}
      >
        <MouseParallaxChild className="horoscope-frame" factorX={0.3} factorY={0.3}>
          <motion.div
            className="horoscope-frame-container"
            initial={{ opacity: 0 }}
            animate={{
              opacity: isActive ? 1 : 0,
              transition: { duration: 0.5, delay: 2 },
            }}
          >
            {sources.numbers.map((item, i) => (
              <span key={i}>{item}</span>
            ))}
          </motion.div>
        </MouseParallaxChild>
        <motion.img
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: isActive ? 1 : 0,
            opacity: isActive ? 1 : 0,
            transition: { duration: 0.5, delay: 1 },
          }}
          className="horoscope-dish"
          src={sources.dishSrc}
          alt="horoscope-dish-img"
        />
        <motion.img
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: isActive ? 1 : 0,
            opacity: isActive ? 1 : 0,
            transition: { duration: 0.5, delay: 1.5 },
          }}
          className="horoscope-img-title"
          src={sources.logoSrc}
          alt="horoscope-img-title"
        />
      </motion.div>
    </div>
  );
};

const HoroscopeGame = (): JSX.Element => {
  const slideData = useLoaderData() as HoroscopeSlideData[];
  const [activeIndex, setActiveIndex] = useState(0);

  console.log(slideData);

  return (
    <div className="horoscope-game-container">
      <Swiper
        className="swiper-horoscope"
        grabCursor={true}
        effect={'creative'}
        creativeEffect={{
          prev: {
            shadow: false,
            translate: [0, 0, -400],
          },
          next: {
            translate: ['100%', 0, 0],
          },
        }}
        modules={[EffectCreative, Keyboard]}
        centeredSlides
        keyboard={{ enabled: true }}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
      >
        {slideData.map((item, index) => (
          <SwiperSlide key={index}>
            <MouseParallaxContainer
              globalFactorX={0.1}
              globalFactorY={0.1}
              containerStyle={{ height: '100%' }}
            >
              <HoroscopeGameSlide sources={item} isActive={index === activeIndex} />
            </MouseParallaxContainer>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HoroscopeGame;
