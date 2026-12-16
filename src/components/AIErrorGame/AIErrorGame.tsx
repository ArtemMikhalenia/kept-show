import { EffectFlip, Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { useState } from 'react';
import { MouseParallaxChild, MouseParallaxContainer } from 'react-parallax-mouse';
import { useLoaderData } from 'react-router';
import type { JSX } from 'react/jsx-runtime';

import { motion } from 'motion/react';

import type {
  AIErrorInterface,
  AIErrorSlideProps,
  AIImageInterface,
} from '../../interfaces/aiErrorInterface';

import './aiErrorGame.scss';

export const AIErrorGameSlide = ({
  cards,
  onToggle,
  onOpenFullscreen,
  isActive,
}: AIErrorSlideProps & {
  cards: AIImageInterface[];
  onToggle: (card: AIImageInterface) => void;
  onOpenFullscreen: (card: AIImageInterface) => void;
  isActive: boolean;
}): JSX.Element => {
  return (
    <div className="swiper-ai-slider">
      <MouseParallaxChild
        factorX={0.2}
        factorY={0.2}
        style={{ height: '100%' }}
        className="swiper-ai-cards"
      >
        {cards.map((card: AIImageInterface, idx: number) => (
          <motion.div
            className="swiper-ai-card"
            key={card.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={
              isActive
                ? {
                    scale: 1,
                    opacity: 1,
                    transition: { duration: 0.5, delay: idx * 0.15 },
                  }
                : { scale: 0, opacity: 0 }
            }
          >
            <button
              className="swiper-ai-card__inner"
              onClick={() => {
                onToggle(card);
                if (!card.clicked) onOpenFullscreen(card);
              }}
            >
              <img
                className={`ai-card-img ${card.clicked ? 'show' : ''}`}
                src={card.src}
                alt={`AI Error card ${card.id}`}
              />
            </button>
          </motion.div>
        ))}
      </MouseParallaxChild>
    </div>
  );
};

const AIErrorGame = (): JSX.Element => {
  const aiCard = useLoaderData() as AIErrorInterface[];
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [fullscreenImage, setFullscreenImage] = useState<AIImageInterface | null>(null);

  const [allCards, setAllCards] = useState<AIImageInterface[][]>(() =>
    aiCard.map((level) => level.answerImages.map((card) => ({ ...card, clicked: false }))),
  );

  const handleToggle = (card: AIImageInterface) => {
    setAllCards((prev) =>
      prev.map((levelCards, levelIdx) =>
        levelIdx === activeIndex
          ? levelCards.map((c) => (c.id === card.id ? { ...c, clicked: !c.clicked } : c))
          : levelCards,
      ),
    );
  };

  const handleOpenFullscreen = (card: AIImageInterface) => {
    if (!card.clicked) setFullscreenImage(card);
  };

  const closeFullscreen = () => {
    if (fullscreenImage) {
      setAllCards((prev) =>
        prev.map((levelCards, levelIdx) =>
          levelIdx === activeIndex
            ? levelCards.map((c) => (c.id === fullscreenImage.id ? { ...c, clicked: false } : c))
            : levelCards,
        ),
      );
    }
    setFullscreenImage(null);
  };

  return (
    <div className="ai-error-game-container">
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
        {aiCard.map((_level, index) => (
          <SwiperSlide key={index}>
            <MouseParallaxContainer globalFactorX={0.1} globalFactorY={0.1}>
              <AIErrorGameSlide
                cards={allCards[index] ?? []}
                onToggle={handleToggle}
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
          <button
            className="fullscreen-close"
            onClick={(e) => {
              e.stopPropagation();
              closeFullscreen();
            }}
            aria-label="Close"
          >
            ×
          </button>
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
