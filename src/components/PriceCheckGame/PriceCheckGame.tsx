import { Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { type MouseEvent, useState } from 'react';
import { MouseParallaxChild, MouseParallaxContainer } from 'react-parallax-mouse';
import { useLoaderData } from 'react-router';
import type { JSX } from 'react/jsx-runtime';

import { motion } from 'motion/react';

import type {
  PriceCheckInterface,
  PriceImageInterface,
} from '../../interfaces/priceCheckInterface';

import cube1 from '../../assets/images/price-check-game/bg/cube-1.webp';
import cube2 from '../../assets/images/price-check-game/bg/cube-2.webp';
import element from '../../assets/images/price-check-game/bg/element.webp';
import star from '../../assets/images/price-check-game/bg/star.webp';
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
        factorX={0.2}
        factorY={0.2}
        style={{ height: '100%' }}
        className={`swiper-price-cards ${grid.grid}`}
      >
        {cards.map((card, idx) => {
          const isRevealed = card.status === 'revealed';
          const cardSrc = isRevealed ? (card.hiddenSrc ?? card.src) : card.src;
          return (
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
                  className={`price-card-img ${isRevealed ? 'show' : ''}`}
                  src={cardSrc}
                  alt={`price ${card.id}`}
                />
              </button>
            </motion.div>
          );
        })}
      </MouseParallaxChild>
    </div>
  );
};

const PriceCheckGame = (): JSX.Element => {
  const levels = useLoaderData() as PriceCheckInterface[];
  const [activeIndex, setActiveIndex] = useState(0);

  const [fullscreenImage, setFullscreenImage] = useState<PriceImageInterface | null>(null);
  const [showHidden, setShowHidden] = useState(false);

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
    setShowHidden(card.status === 'revealed');
    setFullscreenImage(card);
  };

  const closeFullscreen = () => {
    if (fullscreenImage && showHidden) revealCard(fullscreenImage.id);
    setFullscreenImage(null);
    setShowHidden(false);
  };

  const handleFullscreenImageClick = (e: MouseEvent<HTMLImageElement>) => {
    e.stopPropagation();
    setShowHidden((prev) => !prev);
  };

  const fullscreenSrc = fullscreenImage
    ? showHidden
      ? fullscreenImage.hiddenSrc
      : fullscreenImage.src
    : '';

  return (
    <MouseParallaxContainer
      className="price-check-game-container"
      globalFactorX={0.1}
      globalFactorY={0.1}
      containerStyle={{ width: '100%', height: '100%' }}
    >
      <div className="background-images">
        <MouseParallaxChild
          factorX={0.4}
          factorY={0.4}
          style={{ position: 'absolute', width: '100%', height: '100%' }}
        >
          <motion.img
            initial={{ x: '-200%', rotate: '-180deg' }}
            animate={{
              x: 0,
              rotate: '20deg',
              transition: { duration: 1, delay: 2 },
            }}
            className="price-check-cube-1"
            src={cube1}
            alt="price-check-cube-1"
          />
        </MouseParallaxChild>
        <MouseParallaxChild
          factorX={0.2}
          factorY={0.2}
          style={{ position: 'absolute', width: '100%', height: '100%' }}
        >
          <motion.img
            initial={{ x: '200%', rotate: '180deg' }}
            animate={{
              x: 0,
              rotate: '-20deg',
              transition: { duration: 1, delay: 2 },
            }}
            className="price-check-cube-2"
            src={cube2}
            alt="price-check-cube-2"
          />
        </MouseParallaxChild>
        <MouseParallaxChild
          factorX={0.5}
          factorY={0.5}
          style={{ position: 'absolute', width: '100%', height: '100%' }}
        >
          <motion.img
            initial={{ y: '-200%' }}
            animate={{
              y: 0,
              transition: { duration: 1, delay: 2 },
            }}
            className="price-check-element"
            src={element}
            alt="price-check-element"
          />
        </MouseParallaxChild>
        <MouseParallaxChild
          factorX={0.1}
          factorY={0.1}
          style={{ position: 'absolute', width: '100%', height: '100%' }}
        >
          <motion.img
            initial={{ y: '200%', rotate: '180deg' }}
            animate={{
              y: 0,
              rotate: '-20deg',
              transition: { duration: 1, delay: 2 },
            }}
            className="price-check-star"
            src={star}
            alt="price-check-star"
          />
        </MouseParallaxChild>
      </div>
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
            <PriceCheckGameSlide
              cards={allCards[index] ?? []}
              grid={levels[index] ?? []}
              onOpenFullscreen={handleOpenFullscreen}
              isActive={index === activeIndex}
            />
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
            src={fullscreenSrc}
            alt={`price-${fullscreenImage.id}`}
            className="fullscreen-image"
            onClick={handleFullscreenImageClick}
          />
        </div>
      )}
    </MouseParallaxContainer>
  );
};

export default PriceCheckGame;
