import { Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { useRef, useState } from 'react';
import { MouseParallaxChild, MouseParallaxContainer } from 'react-parallax-mouse';
import { useRouteLoaderData } from 'react-router';
import Snowfall from 'react-snowfall';
import type { JSX } from 'react/jsx-runtime';

import { motion } from 'motion/react';

import type { MusicSlideData1 } from '../../data/musicData';

import interImg from '../../assets/images/music-game/interference.webp';
import tabControlsImg from '../../assets/images/music-game/music-timeline/player-controls.webp';
import './musicGameRound1.scss';

interface MusicGame1SlideProps {
  slide: MusicSlideData1;
  isActive: boolean;
  activeTab: string;
  activeTextTab: string;
  isPlaying: boolean;
  onSelect: (tabId: string) => void;
  onToggleText: (tabId: string) => void;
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
      className={`timeline-tab-btn${isActive ? ' active' : ''}${isActive && isPlaying ? ' playing' : ''}`}
      onClick={() => onSelect(tabId)}
    >
      <span className="timeline-tab-btn-img">
        <img src={tabBtnImg} alt="" />
      </span>
      <span className="timeline-tab-btn-title">{title}</span>
    </button>
  );
};

const MusicGameRound1Slide = ({
  slide,
  isActive,
  activeTab,
  activeTextTab,
  isPlaying,
  onSelect,
  onToggleText,
}: MusicGame1SlideProps): JSX.Element => {
  const activeTabData = slide.tabs.find((tab) => tab.id === activeTab) ?? slide.tabs[0];

  return (
    <section className="timeline-game-section">
      <MouseParallaxChild className="timeline-game-tabs" factorX={0.2} factorY={0.2}>
        <motion.div
          className="timeline-game-tab"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1, transition: { delay: 0, duration: 1 } }}
          onClick={() => activeTabData && onToggleText(activeTabData.id)}
        >
          <div className="timeline-game-tab-img">
            {slide.tabContentImg && <img src={slide.tabContentImg} alt="timeline-game-tab-img" />}
          </div>
          <p
            className={`timeline-game-tab-text${
              isActive && activeTabData && activeTextTab === activeTabData.id ? ' active' : ''
            }`}
          >
            <span>{activeTabData.artist}</span>
            <span>{activeTabData.track}</span>
          </p>
          <div className="timeline-game-tab-img-controls">
            <img src={tabControlsImg} alt="timeline-game-tab-img-controls" />
          </div>
        </motion.div>
      </MouseParallaxChild>
      <MouseParallaxChild className="timeline-game-buttons" factorX={0.2} factorY={0.2}>
        {slide.tabs.map((tab) => (
          <AudioTabButton
            key={tab.id}
            tabId={tab.id}
            activeTab={activeTab}
            isPlaying={isPlaying}
            isSlideActive={isActive}
            onSelect={onSelect}
            tabBtnImg={tab.tabBtnImg}
            title={tab.buttonTitle}
          />
        ))}
      </MouseParallaxChild>
    </section>
  );
};

const MusicGameRound1 = (): JSX.Element => {
  const slides = useRouteLoaderData('round1') as MusicSlideData1[];

  const [activeIndex, setActiveIndex] = useState(0);
  const [activeTabs, setActiveTabs] = useState<Record<string, string>>({});
  const [activeTextTabs, setActiveTextTabs] = useState<Record<string, string>>({});
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentSlide = slides[activeIndex];
  const activeTab = currentSlide ? (activeTabs[currentSlide.id] ?? '') : '';
  const activeTextTab = currentSlide ? (activeTextTabs[currentSlide.id] ?? '') : '';

  const handleSelect = (tabId: string) => {
    const audio = audioRef.current;
    if (!audio || !currentSlide) return;

    const tab = currentSlide.tabs.find((t) => t.id === tabId);
    if (!tab) return;

    if (activeTab !== tabId) {
      setActiveTextTabs((prev) => ({ ...prev, [currentSlide.id]: '' }));
    }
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
    audio.src = tab.audio;
    audio.currentTime = 0;
    audio.play().catch(() => {});
    setActiveTabs((prev) => ({ ...prev, [currentSlide.id]: tabId }));
    setIsPlaying(true);
  };

  const handleToggleText = (tabId: string) => {
    if (!currentSlide) return;
    setActiveTextTabs((prev) => ({
      ...prev,
      [currentSlide.id]: prev[currentSlide.id] === tabId ? '' : tabId,
    }));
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
    setActiveTextTabs({});
  };

  return (
    <div className="music-round1-container">
      <Snowfall
        color="rgba(255,255,255,0.5)"
        snowflakeCount={200}
        speed={[1, 1]}
        radius={[1, 4]}
        style={{ zIndex: 2 }}
      />
      <MouseParallaxContainer
        className="music-timeline-container"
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
          className="swiper-music"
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
                <MusicGameRound1Slide
                  slide={slide}
                  isActive={index === activeIndex}
                  activeTab={activeTab}
                  activeTextTab={activeTextTab}
                  isPlaying={isPlaying}
                  onSelect={handleSelect}
                  onToggleText={handleToggleText}
                />
              </MouseParallaxContainer>
            </SwiperSlide>
          ))}
        </Swiper>
      </MouseParallaxContainer>
    </div>
  );
};

export default MusicGameRound1;
