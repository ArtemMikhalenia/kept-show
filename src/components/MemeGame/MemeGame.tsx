import { EffectCube, Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { useState } from 'react';
import { useLoaderData } from 'react-router';
import type { JSX } from 'react/jsx-runtime';

import type { MemeInterface, MemeSlideProps } from '../../interfaces/memeInterface';

import memeVideo from '../../assets/images/meme-game/bg-card.mp4';
import './memeGame.scss';

const MemeGameSlide = ({ card, isActive, onToggle }: MemeSlideProps): JSX.Element => {
  const handleCardClick = () => {
    if (!isActive) return;
    onToggle(card.id);
  };

  return (
    <div className="swiper-meme-slider">
      <div className="swiper-meme-card" onClick={handleCardClick}>
        <video
          className={`meme-card__video ${card.status === 'revealed' ? 'hidden' : ''}`}
          src={memeVideo}
          autoPlay
          muted
          loop
          playsInline
        />
        <img
          className={`meme-card-img ${card.status === 'revealed' ? 'revealed' : ''}`}
          src={card.src}
          alt={`meme ${card.id}`}
        />
      </div>
    </div>
  );
};

const MemeGame = (): JSX.Element => {
  const levels = useLoaderData() as MemeInterface[];
  const [cards, setCards] = useState<MemeInterface[]>(levels);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleToggle = (id: number) => {
    setCards((prev) =>
      prev.map((card) =>
        card.id === id
          ? { ...card, status: card.status === 'hidden' ? 'revealed' : 'hidden' }
          : card,
      ),
    );
  };

  return (
    <div className="meme-game-container">
      <Swiper
        className="swiper-meme"
        effect="cube"
        cubeEffect={{ shadow: true, slideShadows: true, shadowOffset: 20, shadowScale: 0.94 }}
        grabCursor
        modules={[EffectCube, Keyboard]}
        keyboard={{ enabled: true }}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.activeIndex);
        }}
      >
        {cards.map((card, index) => (
          <SwiperSlide key={card.id}>
            <MemeGameSlide card={card} isActive={index === activeIndex} onToggle={handleToggle} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default MemeGame;
