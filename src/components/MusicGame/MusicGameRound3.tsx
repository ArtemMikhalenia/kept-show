import { Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { useState } from 'react';
import { MouseParallaxChild, MouseParallaxContainer } from 'react-parallax-mouse';
import { useRouteLoaderData } from 'react-router';
import Snowfall from 'react-snowfall';
import type { JSX } from 'react/jsx-runtime';

import { motion } from 'motion/react';

import type { MusicSlideData3 } from '../../data/musicData';

import interImg from '../../assets/images/music-game/interference.webp';
import './musicGameRound3.scss';

interface MusicGame3SlideProps {
  slide: MusicSlideData3;
  isActive: boolean;
  isCardFlipped: boolean;
  onToggleCard: (slideId: string) => void;
}

const MusicGameRound3Slide = ({
  slide,
  isActive,
  isCardFlipped,
  onToggleCard,
}: MusicGame3SlideProps): JSX.Element => {
  return (
    <section className="prank-game-section">
      <MouseParallaxChild
        className={`prank-game-card${isActive ? ' active' : ''}`}
        factorX={0.2}
        factorY={0.2}
      >
        <motion.div
          className="prank-game-card-img"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1, transition: { delay: 0.5, duration: 1 } }}
          onClick={() => onToggleCard(slide.id)}
          style={{
            backgroundImage: `url(${isCardFlipped ? slide.cardHiddenImage : slide.cardImage})`,
          }}
        />
      </MouseParallaxChild>
      <MouseParallaxChild className="prank-game-answers" factorX={0.2} factorY={0.2}>
        {slide.blocks.map((item, i) => (
          <motion.div
            key={item.id}
            className="prank-game-answer"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1, transition: { delay: 1 * i, duration: 1 } }}
          >
            <span className="prank-game-answer-img">
              <img src={item.tabImg} alt="prank-game-answer-img" />
            </span>
            <span className="prank-game-answer-title">{item.artist}</span>
          </motion.div>
        ))}
      </MouseParallaxChild>
    </section>
  );
};

const MusicGameRound3 = (): JSX.Element => {
  const slides = useRouteLoaderData('round3') as MusicSlideData3[];

  const [activeIndex, setActiveIndex] = useState(0);
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  const toggleCard = (slideId: string) => {
    setFlippedCards((prev) => ({
      ...prev,
      [slideId]: !prev[slideId],
    }));
  };

  const handleSlideChange = (swiper: { activeIndex: number }) => {
    setActiveIndex(swiper.activeIndex);
  };

  return (
    <div className="music-round3-container">
      <Snowfall
        color="rgba(255,255,255,0.5)"
        snowflakeCount={200}
        speed={[1, 1]}
        radius={[1, 4]}
        style={{ zIndex: 2 }}
      />
      <MouseParallaxContainer
        className="music-prank-container"
        globalFactorX={0.1}
        globalFactorY={0.1}
      >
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
        <Swiper
          className="swiper-prank"
          grabCursor={true}
          modules={[Keyboard]}
          centeredSlides={true}
          slidesPerView={'auto'}
          keyboard={{ enabled: true }}
          onSlideChange={handleSlideChange}
        >
          {slides.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <SwiperSlide key={slide.id}>
                <MouseParallaxContainer
                  globalFactorX={0.1}
                  globalFactorY={0.1}
                  containerStyle={{ height: '100%' }}
                >
                  <MusicGameRound3Slide
                    slide={slide}
                    isActive={isActive}
                    isCardFlipped={Boolean(flippedCards[slide.id])}
                    onToggleCard={toggleCard}
                  />
                </MouseParallaxContainer>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </MouseParallaxContainer>
    </div>
  );
};

export default MusicGameRound3;
