// import { EffectFlip, Keyboard } from 'swiper/modules';
// import { Swiper, SwiperSlide } from 'swiper/react';
import { motion } from 'motion/react';

import { type JSX, useState } from 'react';
import {
  MouseParallaxChild,
  // MouseParallaxContainer
} from 'react-parallax-mouse';
// import { useLoaderData } from 'react-router';

// import { motion } from 'motion/react';

import img1 from '../../assets/images/bar-game/1/1.1.png';
import img2 from '../../assets/images/bar-game/1/1.2.png';
import img3 from '../../assets/images/bar-game/1/1.3.png';
import img4 from '../../assets/images/bar-game/1/1.4.png';
import img5 from '../../assets/images/bar-game/1/1_glintwein.png';

import barMenu from '../../assets/images/bar-game/bar_menu.png';

// export interface DrinksInterface {
//   lvl: number;
//   background: string;
//   containerType: string;
//   correctAnswer: string[];
//   correctImg: string[];
//   drinks: DrinkInterface[];
// }

// export interface DrinkInterface {
//   id: string;
//   variant: string;
//   numberColor: string;
//   factClassName: string;
//   factText: string;
//   clicked: boolean;
// }

// export interface BarSlideProps {
//   level: DrinksInterface;
//   initialFacts: DrinkInterface[];
//   isActive: boolean;
// }

// import type {
//   FactInterface,
//   FactsInterface,
//   FactsSlideProps,
// } from '../../interfaces/factsInterface';

import './barGame.scss';
import { EffectFlip, Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

export const BarGameSlide = (
  // { level, initialFacts, isActive }
  // : BarSlideProps
): JSX.Element => {
  // const [facts, setFacts] = useState<DrinkInterface[]>(initialFacts);
  // const [showDruzhko, setShowDruzhko] = useState<boolean>(false);
  // const [showNews, setShowNews] = useState<boolean>(false);

  // const handleAudio = (): void => {
  //   const audioArr = [];
  //   const randomIndex = Math.floor(Math.random() * audioArr.length);
  //   audioArr[randomIndex]();
  // };

  // useEffect(() => {
  //   if (showDruzhko) {
  //     const timeout = setTimeout(() => {
  //       setShowDruzhko(false);
  //     }, 4000);

  //     return () => clearTimeout(timeout);
  //   }
  // }, [showDruzhko]);

  // const toggleCard = (id: string): void => {
  //   setFacts((prevFacts) =>
  //     prevFacts.map((fact) => (fact.id === id ? { ...fact, clicked: !fact.clicked } : fact)),
  //   );
  // };

  // const checkAnswer = (): void => {
  //   const selectedFacts = facts.filter((item) => item.clicked);
  //   const selectedIds = selectedFacts.map((item) => item.id);
  //   const correctAnswers = level.correctAnswer;

  //   const isCorrect =
  //     correctAnswers.every((id) => selectedIds.includes(id)) &&
  //     selectedIds.every((id) => correctAnswers.includes(id));

  //   if (isCorrect) {
  //     setShowDruzhko(false);
  //     setShowNews(true);
  //   } else {
  //     if (selectedIds.length !== 0) {
  //       setShowDruzhko(true);
  //       setShowNews(false);
  //       // handleAudio();
  //     }
  //   }
  //   setFacts((prevFacts) =>
  //     prevFacts.map((fact) => ({
  //       ...fact,
  //       clicked: false,
  //     })),
  //   );
  // };

  // const closeNews = (): void => {
  //   setShowNews(false);
  // };

  return (
    <div className="bar-slider">
      <MouseParallaxChild
        factorX={0.5}
        factorY={0.5}
        style={{ height: '100%' }}
        className="grid-container"
      >
        <div className="bar-ingredients">
          <motion.img
            initial={{ scale: 0 }}
            animate={{
              scale: 1,
              transition: { duration: 1, delay: 1 },
            }}
            className="bar-ingredient"
            src={img1}
            alt="bar-ingredient"
          />
          <motion.img
            initial={{ scale: 0 }}
            animate={{
              scale: 1,
              transition: { duration: 1, delay: 1.2 },
            }}
            className="bar-ingredient"
            src={img3}
            alt="bar-ingredient"
          />
          <motion.img
            initial={{ scale: 0 }}
            animate={{
              scale: 1,
              transition: { duration: 1, delay: 1.4 },
            }}
            className="bar-ingredient"
            src={img4}
            alt="bar-ingredient"
          />
          <motion.img
            initial={{ scale: 0 }}
            animate={{
              scale: 1,
              transition: { duration: 1, delay: 1.6 },
            }}
            className="bar-ingredient"
            src={img2}
            alt="bar-ingredient"
          />
        </div>
        <div className="bar-answer">
          <motion.img
            initial={{ scale: 0 }}
            animate={{
              scale: 1,
              transition: { duration: 1, delay: 1 },
            }}
            className="bar-menu-img"
            src={barMenu}
            alt="bar-menu-img"
          />
          <motion.div
            className="bar-answer-btn-wrap"
            initial={{ scale: 0 }}
            animate={{
              scale: 1,
              transition: { duration: 1, delay: 2 },
            }}
            whileTap={{ scale: 0.9 }}
          >
            <button className="bar-answer-btn">Смешать ингредиенты</button>
          </motion.div>
          {/* <motion.div
            initial={{ scale: 0 }}
            animate={{
              scale: 1,
              transition: { duration: 1, delay: 0 },
            }}
            className="bar-answer-content"
          >
            <img className="bar-answer-img" src={img5} alt="bar-answer-img" />
          </motion.div> */}
        </div>
      </MouseParallaxChild>

      {/* <div
        className="img-container-facts"
        // onClick={closeNews}
        style={{
          opacity: showNews ? 1 : 0,
          backgroundColor: showNews ? 'rgba(0, 0, 0, 0.6)' : 'none',
          zIndex: showNews ? 1 : -1,
          transition: 'all 0.5s ease 0s',
        }}
      > */}
      {/* {level.correctImg.map((image, i: number): JSX.Element => (
          <img key={i} src={image} className="img-fact" alt="fact-img" />
        ))} */}
      {/* </div> */}
    </div>
  );
};

const BarGame = (): JSX.Element => {
  // const factCard = useLoaderData() as DrinksInterface[];
  // const [slider, setSlider] = useState<DrinksInterface[]>(factCard);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  console.log(activeIndex);
  // useEffect(() => {
  //   setSlider(factCard);
  // }, [factCard]);

  return (
    <div className="bar-game-container">
      <Swiper
        className="swiper-bar"
        effect={'flip'}
        grabCursor={true}
        modules={[EffectFlip, Keyboard]}
        centeredSlides={true}
        flipEffect={{
          slideShadows: false,
        }}
        keyboard={{
          enabled: true,
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
      >
        <SwiperSlide>
          <BarGameSlide />
        </SwiperSlide>
        <SwiperSlide>
          <BarGameSlide />
        </SwiperSlide>

        {/* {slider.map((level: DrinksInterface, index: number): JSX.Element => (
          <SwiperSlide key={level.lvl}>
            <MouseParallaxContainer globalFactorX={0.1} globalFactorY={0.1}>
              <BarGameSlide
                level={level}
                initialFacts={level.facts.map((fact) => ({
                  ...fact,
                  clicked: false,
                }))}
                isActive={index === activeIndex}
              />
            </MouseParallaxContainer>
          </SwiperSlide>
        ))} */}
      </Swiper>
    </div>
  );
};

export default BarGame;
