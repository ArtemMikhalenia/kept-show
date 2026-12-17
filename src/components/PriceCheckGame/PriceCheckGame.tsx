// import type { AIErrorInterface, AIImageInterface } from '../../interfaces/aiErrorInterface';
import { Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { useState } from 'react';
import { MouseParallaxChild, MouseParallaxContainer } from 'react-parallax-mouse';
import { useLoaderData } from 'react-router';
import type { JSX } from 'react/jsx-runtime';

import { motion } from 'motion/react';

import type {
  PriceCheckInterface,
  PriceImageInterface,
} from '../../interfaces/priceCheckInterface';

import './priceCheckGame.scss';

type PriceCheckGameSlideProps = {
  cards: PriceImageInterface[];
  grid: PriceCheckInterface;
  onOpenFullscreen: (card: PriceImageInterface) => void;
  isActive: boolean;
};

const PriceCheckGameSlide = ({
  cards,
  grid,
  onOpenFullscreen,
  isActive,
}: PriceCheckGameSlideProps): JSX.Element => {
  return (
    <div className="swiper-price-slider">
      <MouseParallaxChild
        // factorX={0.2}
        // factorY={0.2}
        style={{ height: '100%' }}
        className={`swiper-price-cards ${grid.grid}`}
      >
        {cards.map((card, idx) => (
          <motion.div
            className={`swiper-price-card ${card.cardGrid}`}
            key={card.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: isActive ? 1 : 0,
              opacity: isActive ? 1 : 0,
              transition: { duration: 0.5, delay: idx * 0.15 },
            }}
          >
            <button className="swiper-price-card__inner" onClick={() => onOpenFullscreen(card)}>
              <img
                className={`price-card-img ${card.status === 'revealed' ? 'show' : ''}`}
                src={card.src}
                alt={`price ${card.id}`}
              />
              <img src={card.src} alt="" />
            </button>
          </motion.div>
        ))}
      </MouseParallaxChild>
    </div>
  );
};

const PriceCheckGame = (): JSX.Element => {
  const levels = useLoaderData() as PriceCheckInterface[];
  const [activeIndex, setActiveIndex] = useState(0);

  const [fullscreenImage, setFullscreenImage] = useState<PriceImageInterface | null>(null);

  const [allCards, setAllCards] = useState<PriceImageInterface[][]>(() =>
    levels.map((level) => level.images.map((card) => ({ ...card, status: 'hidden' as const }))),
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

  const handleOpenFullscreen = (card: PriceImageInterface) => {
    setFullscreenImage(card);
  };

  const closeFullscreen = () => {
    if (fullscreenImage) revealCard(fullscreenImage.id);
    setFullscreenImage(null);
  };

  return (
    <div className="price-check-game-container">
      <Swiper
        className="swiper-price-check"
        grabCursor
        direction={'vertical'}
        modules={[Keyboard]}
        centeredSlides={true}
        keyboard={{ enabled: true }}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
      >
        {levels.map((_level, index) => (
          <SwiperSlide key={index}>
            {/* <MouseParallaxContainer globalFactorX={0.1} globalFactorY={0.1}> */}
            <PriceCheckGameSlide
              cards={allCards[index] ?? []}
              grid={levels[index] ?? []}
              onOpenFullscreen={handleOpenFullscreen}
              isActive={index === activeIndex}
            />
            {/* </MouseParallaxContainer> */}
          </SwiperSlide>
        ))}
      </Swiper>
      {fullscreenImage && (
        <div
          className="price-check-game-overlay"
          onClick={closeFullscreen}
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen image"
        >
          <img
            src={fullscreenImage.src}
            alt={`Price ${fullscreenImage.id}`}
            className="fullscreen-image"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};

export default PriceCheckGame;
