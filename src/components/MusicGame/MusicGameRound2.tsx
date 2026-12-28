import { Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { useRef, useState } from 'react';
import { MouseParallaxChild, MouseParallaxContainer } from 'react-parallax-mouse';
import { useRouteLoaderData } from 'react-router';
import Snowfall from 'react-snowfall';
import type { JSX } from 'react/jsx-runtime';

import { motion } from 'motion/react';

import type { MusicSlideData2 } from '../../data/musicData';

import interImg from '../../assets/images/music-game/interference.webp';
import './musicGameRound2.scss';

interface MusicGame2SlideProps {
  slide: MusicSlideData2;
  isActive: boolean;
  isPlaying: boolean;
  isTextVisible: boolean;
  onTogglePlay: () => void;
}

const AudioSlideButton = ({
  isPlaying,
  onTogglePlay,
  isActive,
}: {
  isPlaying: boolean;
  onTogglePlay: () => void;
  isActive: boolean;
}) => (
  <button
    disabled={!isActive}
    className={`fact-slide-btn${isPlaying ? ' playing' : ''}`}
    onClick={onTogglePlay}
  >
    {isPlaying ? '⏸' : '▶'}
  </button>
);

const MusicGameRound2Slide = ({
  slide,
  isActive,
  isPlaying,
  isTextVisible,
  onTogglePlay,
}: MusicGame2SlideProps): JSX.Element => {
  return (
    <section className="fact-game-section">
      <MouseParallaxChild className="fact-game-card" factorX={0.2} factorY={0.2}>
        <motion.div
          className={`fact-game-card-content${isActive ? ' active' : ''}`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1, transition: { delay: 0.5, duration: 1 } }}
        >
          <div className="fact-game-card-img">
            {slide.cardContentImg && <img src={slide.cardContentImg} alt="fact-game-card-img" />}
          </div>
          <div className={`fact-game-card-text-wrap${isTextVisible ? ' active' : ''}`}>
            <p className="fact-game-card-text">
              <span>{slide.artist}</span>
              <span>{slide.track}</span>
            </p>
          </div>
          <AudioSlideButton isActive={isActive} isPlaying={isPlaying} onTogglePlay={onTogglePlay} />
        </motion.div>
      </MouseParallaxChild>
      <motion.div
        className="fact-game-content"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1, transition: { delay: 0.5, duration: 1 } }}
      >
        <MouseParallaxChild factorX={0.2} factorY={0.2} className="fact-game-image">
          <motion.img
            initial={{ scale: 0 }}
            whileInView={{ scale: 1, transition: { delay: 1, duration: 1 } }}
            src={slide.slideContentImg}
            alt="slide-content-image"
          />
        </MouseParallaxChild>
        <MouseParallaxChild factorX={0.2} factorY={0.2} className="fact-game-text">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1, transition: { delay: 1, duration: 1 } }}
          >
            {slide.slideText}
          </motion.p>
        </MouseParallaxChild>
      </motion.div>
    </section>
  );
};

const MusicGameRound2 = (): JSX.Element => {
  const slides = useRouteLoaderData('round2') as MusicSlideData2[];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [visibleTexts, setVisibleTexts] = useState<Record<string, boolean>>({});
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentSlide = slides[activeIndex];

  const handleTogglePlay = () => {
    const audio = audioRef.current;
    if (!audio || !currentSlide) return;

    setVisibleTexts((prev) =>
      prev[currentSlide.id] ? prev : { ...prev, [currentSlide.id]: true },
    );

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    if (!audio.src || audio.src !== currentSlide.cardTrack) {
      audio.src = currentSlide.cardTrack;
      audio.currentTime = 0;
    }

    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch((err) => {
        console.error('audio play failed:', err);
        setIsPlaying(false);
      });
  };

  const handleSlideChange = (swiper: { activeIndex: number }) => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      audio.removeAttribute('src');
      audio.load();
    }
    setActiveIndex(swiper.activeIndex);
    setIsPlaying(false);
  };

  return (
    <div className="music-round2-container">
      <Snowfall
        color="rgba(255,255,255,0.5)"
        snowflakeCount={200}
        speed={[1, 1]}
        radius={[1, 4]}
        style={{ zIndex: 2 }}
      />
      <MouseParallaxContainer
        className="music-fact-container"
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
        <audio ref={audioRef} preload="metadata" onEnded={() => setIsPlaying(false)} />
        <Swiper
          className="swiper-fact"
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
                  <MusicGameRound2Slide
                    slide={slide}
                    isActive={isActive}
                    isPlaying={isActive && isPlaying}
                    isTextVisible={Boolean(visibleTexts[slide.id])}
                    onTogglePlay={handleTogglePlay}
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

export default MusicGameRound2;
