import { Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { useRef, useState } from 'react';
import { MouseParallaxChild, MouseParallaxContainer } from 'react-parallax-mouse';
import { useRouteLoaderData } from 'react-router';
import Snowfall from 'react-snowfall';
import type { JSX } from 'react/jsx-runtime';

import { motion } from 'motion/react';

import type { MusicSlideData4 } from '../../data/musicData';

import interImg from '../../assets/images/music-game/interference.webp';
import controlsImg from '../../assets/images/music-game/music-timeline/player-controls.webp';
import './musicGameRound4.scss';

interface MusicGame4SlideProps {
  slide: MusicSlideData4;
  isActive: boolean;
  activeTab: string;
  isPlaying: boolean;
  onSelect: (tabId: string) => void;
}

const AudioTabButton = ({
  tabId,
  activeTab,
  isPlaying,
  isSlideActive,
  onSelect,
  tabBtnImg,
  title,
}: {
  tabId: string;
  activeTab: string;
  isPlaying: boolean;
  isSlideActive: boolean;
  onSelect: (tabId: string) => void;
  tabBtnImg: string;
  title: string;
}) => {
  const isActive = isSlideActive && activeTab === tabId;
  return (
    <button
      disabled={!isSlideActive}
      className={`synth-block-btn${isActive ? ' active' : ''}${isActive && isPlaying ? ' playing' : ''}`}
      onClick={() => onSelect(tabId)}
    >
      <span className="synth-block-btn-img">
        <img src={tabBtnImg} alt="" />
      </span>
      <span className="synth-block-btn-title">{title}</span>
    </button>
  );
};

const MusicGameRound4Slide = ({
  slide,
  isActive,
  activeTab,
  isPlaying,
  onSelect,
}: MusicGame4SlideProps): JSX.Element => {
  return (
    <section className="synth-game-section">
      <MouseParallaxChild className="synth-game-cards" factorX={0.2} factorY={0.2}>
        <motion.div
          className="synth-game-card"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1, transition: { delay: 0, duration: 1 } }}
        >
          <div className="synth-game-card-img">
            {slide.cardContentImg && <img src={slide.cardContentImg} alt="synth-game-card-img" />}
          </div>
          <p className="synth-game-card-text">
            <span>{slide.cardText}</span>
          </p>
          <div className="synth-game-block-img-controls">
            <img src={controlsImg} alt="synth-game-block-img-controls" />
          </div>
        </motion.div>
      </MouseParallaxChild>
      <MouseParallaxChild className="synth-right-block" factorX={0.2} factorY={0.2}>
        <MouseParallaxChild className="synth-game-buttons" factorX={0.2} factorY={0.2}>
          {slide.blocks.map((block) => (
            <AudioTabButton
              key={block.id}
              tabId={block.id}
              activeTab={activeTab}
              isPlaying={isPlaying}
              isSlideActive={isActive}
              onSelect={onSelect}
              tabBtnImg={block.blockBtnImg}
              title={block.buttonTitle}
            />
          ))}
        </MouseParallaxChild>
        <MouseParallaxChild className="synth-right-block-img" factorX={0.3} factorY={0.3}>
          <motion.img
            src={slide.slideImg}
            initial={{ y: '200%' }}
            animate={{ y: isActive ? 0 : '200%', transition: { delay: 1, duration: 1 } }}
          />
        </MouseParallaxChild>
      </MouseParallaxChild>
    </section>
  );
};

const MusicGameRound4 = (): JSX.Element => {
  const slides = useRouteLoaderData('round4') as MusicSlideData4[];

  const [activeIndex, setActiveIndex] = useState(0);
  const [activeTabs, setActiveTabs] = useState<Record<string, string>>({});
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentSlide = slides[activeIndex];
  const activeTab = currentSlide ? (activeTabs[currentSlide.id] ?? '') : '';

  const handleSelect = (tabId: string) => {
    const audio = audioRef.current;
    if (!audio || !currentSlide) return;

    const block = currentSlide.blocks.find((t) => t.id === tabId);
    if (!block) return;

    if (activeTab === tabId && isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }
    if (activeTab === tabId && !isPlaying) {
      audio.play().catch(() => {});
      setIsPlaying(true);
      return;
    }
    audio.src = block.audio;
    audio.currentTime = 0;
    audio.play().catch(() => {});
    setActiveTabs((prev) => ({ ...prev, [currentSlide.id]: tabId }));
    setIsPlaying(true);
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
    setActiveTabs({});
  };

  return (
    <div className="music-round4-container">
      <Snowfall
        color="rgba(255,255,255,0.5)"
        snowflakeCount={200}
        speed={[1, 1]}
        radius={[1, 4]}
        style={{ zIndex: 2 }}
      />
      <MouseParallaxContainer
        className="music-synth-container"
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
          className="swiper-synth"
          grabCursor={true}
          modules={[Keyboard]}
          centeredSlides={true}
          slidesPerView={'auto'}
          keyboard={{ enabled: true }}
          onSlideChange={handleSlideChange}
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={slide.id}>
              <MouseParallaxContainer
                globalFactorX={0.1}
                globalFactorY={0.1}
                containerStyle={{ height: '100%' }}
              >
                <MusicGameRound4Slide
                  slide={slide}
                  isActive={index === activeIndex}
                  activeTab={activeTab}
                  isPlaying={isPlaying}
                  onSelect={handleSelect}
                />
              </MouseParallaxContainer>
            </SwiperSlide>
          ))}
        </Swiper>
      </MouseParallaxContainer>
    </div>
  );
};

export default MusicGameRound4;
