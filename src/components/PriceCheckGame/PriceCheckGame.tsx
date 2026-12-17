// import type { AIErrorInterface, AIImageInterface } from '../../interfaces/aiErrorInterface';
import { Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { useState } from 'react';
import {
  MouseParallaxChild,
  // MouseParallaxContainer
} from 'react-parallax-mouse';
// import { useLoaderData } from 'react-router';
import type { JSX } from 'react/jsx-runtime';

import { motion } from 'motion/react';

// import img1 from '../../assets/images/price-check-game/level-hidden/1_h.png';
// import img2 from '../../assets/images/price-check-game/level-hidden/2_h.png';
// import img3 from '../../assets/images/price-check-game/level-hidden/3_h.png';
// import img4 from '../../assets/images/price-check-game/level-hidden/4_h.png';
// import img5 from '../../assets/images/price-check-game/level-hidden/5_h.png';
// import img6 from '../../assets/images/price-check-game/level-hidden/6_h.png';
// import img7 from '../../assets/images/price-check-game/level-hidden/7_h.png';
// import img8 from '../../assets/images/price-check-game/level-hidden/8_h.png';
// import img9 from '../../assets/images/price-check-game/level-hidden/9_h.png';
// import img10 from '../../assets/images/price-check-game/level-hidden/10_h.png';
// import img11 from '../../assets/images/price-check-game/level-hidden/11_h.png';
// import img12 from '../../assets/images/price-check-game/level-hidden/12_h.png';
// import img13 from '../../assets/images/price-check-game/level-hidden/13_h.png';
// import img14 from '../../assets/images/price-check-game/level-hidden/14_h.png';
// import img15 from '../../assets/images/price-check-game/level-hidden/15_h.png';
// import img16 from '../../assets/images/price-check-game/level-hidden/16_h.png';

import './priceCheckGame.scss';

// type PriceCheckGameSlideProps = {
// cards: AIImageInterface[];
// onOpenFullscreen: (card: AIImageInterface) => void;
// isActive: boolean;
// };

const PriceCheckGameSlide = (
  // {
  // cards,
  // onOpenFullscreen,
  // isActive,
  // },
  // : PriceCheckGameSlideProps
): JSX.Element => {
  return (
    <div className="swiper-price-slider">
      <MouseParallaxChild
        factorX={0.2}
        factorY={0.2}
        style={{ height: '100%' }}
        className="swiper-price-cards"
      >
        {/* {cards.map((card, idx) => (
          <motion.div
            className="swiper-price-card"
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
                alt={`Price ${card.id}`}
              />
            </button>
          </motion.div>
        ))} */}

        <motion.div
          className="swiper-price-card"
          // key={card.id}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            // scale: isActive ? 1 : 0,
            // opacity: isActive ? 1 : 0,
            // transition: { duration: 0.5, delay: idx * 0.15 },
            scale: 1,
            opacity: 1,
          }}
        >
          <button
            className="swiper-price-card__inner"
            // onClick={() => onOpenFullscreen(card)}
          >
            {/* <img
              className={`price-card-img ${card.status === 'revealed' ? 'show' : ''}`}
              src={card.src}
              alt={`Price ${card.id}`}
            /> */}
            {/* <img src={img14} alt="" /> */}
          </button>
        </motion.div>
      </MouseParallaxChild>
    </div>
  );
};

const PriceCheckGame = (): JSX.Element => {
  // const levels = useLoaderData() as AIErrorInterface[];
  const [activeIndex, setActiveIndex] = useState(0);
  // const [fullscreenImage, setFullscreenImage] = useState<AIImageInterface | null>(null);

  // const [allCards, setAllCards] = useState<AIImageInterface[][]>(() =>
  //   levels.map((level) =>
  //     level.answerImages.map((card) => ({ ...card, status: 'hidden' as const })),
  //   ),
  // );

  // const revealCard = (cardId: string) => {
  //   setAllCards((prev) =>
  //     prev.map((levelCards, levelIdx) =>
  //       levelIdx === activeIndex
  //         ? levelCards.map((c) => (c.id === cardId ? { ...c, status: 'revealed' as const } : c))
  //         : levelCards,
  //     ),
  //   );
  // };

  // const handleOpenFullscreen = (card: AIImageInterface) => {
  //   setFullscreenImage(card);
  // };

  // const closeFullscreen = () => {
  //   if (fullscreenImage) revealCard(fullscreenImage.id);
  //   setFullscreenImage(null);
  // };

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
        <SwiperSlide>
          <PriceCheckGameSlide />
        </SwiperSlide>
        <SwiperSlide>
          <PriceCheckGameSlide />
        </SwiperSlide>
        <SwiperSlide>
          <PriceCheckGameSlide />
        </SwiperSlide>
        {/* {levels.map((_level, index) => (
          <SwiperSlide key={index}>
            <MouseParallaxContainer globalFactorX={0.1} globalFactorY={0.1}>
              <PriceCheckGameSlide
                cards={allCards[index] ?? []}
                onOpenFullscreen={handleOpenFullscreen}
                isActive={index === activeIndex}
              />
            </MouseParallaxContainer>
          </SwiperSlide>
        ))} */}
      </Swiper>
      {/* {fullscreenImage && (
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
      )} */}
    </div>
  );
};

export default PriceCheckGame;
