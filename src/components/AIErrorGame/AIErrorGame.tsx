import { EffectFlip, Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { useState } from 'react';
import { MouseParallaxChild, MouseParallaxContainer } from 'react-parallax-mouse';
import { useLoaderData } from 'react-router';
import type { JSX } from 'react/jsx-runtime';

import { motion } from 'motion/react';

import type { AIErrorInterface, AIImageInterface } from '../../interfaces/aiErrorInterface';

import heart from '../../assets/images/ai-error-game/bg/heart.webp';
import star from '../../assets/images/ai-error-game/bg/star.webp';
import triangle from '../../assets/images/ai-error-game/bg/triangle.webp';
import errorVideo from '../../assets/images/ai-error-game/error.mp4';
import './aiErrorGame.scss';

type AIErrorGameSlideProps = {
  cards: AIImageInterface[];
  onOpenFullscreen: (card: AIImageInterface) => void;
  isActive: boolean;
};

const AIErrorGameSlide = ({
  cards,
  onOpenFullscreen,
  isActive,
}: AIErrorGameSlideProps): JSX.Element => {
  return (
    <div className="swiper-ai-slider">
      <MouseParallaxChild
        factorX={0.2}
        factorY={0.2}
        style={{ height: '100%' }}
        className="swiper-ai-cards"
      >
        {cards.map((card, idx) => (
          <motion.div
            className="swiper-ai-card"
            key={card.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: isActive ? 1 : 0,
              opacity: isActive ? 1 : 0,
              transition: { duration: 0.5, delay: idx * 0.15 },
            }}
          >
            <button className="swiper-ai-card__inner" onClick={() => onOpenFullscreen(card)}>
              <video
                className={`ai-error-card__video ${card.status === 'revealed' ? 'hidden' : ''}`}
                src={errorVideo}
                autoPlay
                muted
                loop
                playsInline
              />
              <img
                className={`ai-card-img ${card.status === 'revealed' ? 'show' : ''}`}
                src={card.src}
                alt={`AI Error ${card.id}`}
              />
            </button>
          </motion.div>
        ))}
      </MouseParallaxChild>
    </div>
  );
};

const AIErrorGame = (): JSX.Element => {
  const levels = useLoaderData() as AIErrorInterface[];
  const [activeIndex, setActiveIndex] = useState(0);
  const [fullscreenImage, setFullscreenImage] = useState<AIImageInterface | null>(null);

  const [allCards, setAllCards] = useState<AIImageInterface[][]>(() =>
    levels.map((level) =>
      level.answerImages.map((card) => ({ ...card, status: 'hidden' as const })),
    ),
  );

  const revealCard = (cardId: string) => {
    setAllCards((prev) =>
      prev.map((levelCards, levelIdx) =>
        levelIdx === activeIndex
          ? levelCards.map((c) => (c.id === cardId ? { ...c, status: 'revealed' as const } : c))
          : levelCards,
      ),
    );
  };

  const handleOpenFullscreen = (card: AIImageInterface) => {
    setFullscreenImage(card);
  };

  const closeFullscreen = () => {
    if (fullscreenImage) revealCard(fullscreenImage.id);
    setFullscreenImage(null);
  };

  return (
    <div className="ai-error-game-container">
      <div className="background-images">
        <motion.img
          initial={{ x: '-200%', rotate: '-20deg' }}
          animate={{
            x: 0,
            rotate: '-20deg',
            transition: { duration: 1, delay: 2 },
          }}
          className="ai-error-heart"
          src={heart}
          alt="ai-error-heart"
        />
        <motion.img
          initial={{ x: '200%' }}
          animate={{
            x: 0,
            transition: { duration: 1, delay: 2 },
          }}
          className="ai-error-star"
          src={star}
          alt="ai-error-star"
        />
        <motion.img
          initial={{ y: '-200%', rotate: '-40deg' }}
          animate={{
            y: 0,
            rotate: '-40deg',
            transition: { duration: 1, delay: 2 },
          }}
          className="ai-error-triangle"
          src={triangle}
          alt="ai-error-triangle"
        />
      </div>
      <Swiper
        className="swiper-ai-error"
        effect="flip"
        grabCursor
        modules={[EffectFlip, Keyboard]}
        centeredSlides
        flipEffect={{ slideShadows: false }}
        keyboard={{ enabled: true }}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
      >
        {levels.map((_level, index) => (
          <SwiperSlide key={index}>
            <MouseParallaxContainer globalFactorX={0.1} globalFactorY={0.1}>
              <AIErrorGameSlide
                cards={allCards[index] ?? []}
                onOpenFullscreen={handleOpenFullscreen}
                isActive={index === activeIndex}
              />
            </MouseParallaxContainer>
          </SwiperSlide>
        ))}
      </Swiper>
      {fullscreenImage && (
        <div
          className="ai-error-game-overlay"
          onClick={closeFullscreen}
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen image"
        >
          <img
            src={fullscreenImage.src}
            alt={`AI Error ${fullscreenImage.id}`}
            className="fullscreen-image"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};

export default AIErrorGame;
