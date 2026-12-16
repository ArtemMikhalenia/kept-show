import { EffectFlip, Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { useState } from 'react';
import { MouseParallaxChild, MouseParallaxContainer } from 'react-parallax-mouse';
import { useLoaderData } from 'react-router';
import type { JSX } from 'react/jsx-runtime';

import { motion } from 'motion/react';

import type { AIErrorInterface, AIImageInterface } from '../../interfaces/aiErrorInterface';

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
              <img
                className={`ai-card-img ${card.clicked ? 'show' : ''}`}
                src={card.src}
                alt="swiper-ai-card-img"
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

  const [allCards, setAllCards] = useState(() =>
    levels.map((level) => level.answerImages.map((card) => ({ ...card, clicked: false }))),
  );

  const updateCardClicked = (cardId: string, clicked: boolean) => {
    setAllCards((prev) =>
      prev.map((levelCards, levelIdx) =>
        levelIdx === activeIndex
          ? levelCards.map((c) => (c.id === cardId ? { ...c, clicked } : c))
          : levelCards,
      ),
    );
  };

  const handleOpenFullscreen = (card: AIImageInterface) => {
    if (!card.clicked) setFullscreenImage(card);
  };

  const closeFullscreen = () => {
    if (fullscreenImage) updateCardClicked(fullscreenImage.id, true);
    setFullscreenImage(null);
  };

  return (
    <div className="ai-error-game-container">
      <div className="background-images"></div>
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
