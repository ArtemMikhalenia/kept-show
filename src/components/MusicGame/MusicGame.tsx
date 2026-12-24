import { EffectCreative, Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { useState } from 'react';
// import * as React from 'react';
import { MouseParallaxChild, MouseParallaxContainer } from 'react-parallax-mouse';
import { useLoaderData } from 'react-router';
import type { JSX } from 'react/jsx-runtime';

import { motion } from 'motion/react';

import type { HoroscopeSlideData, HoroscopeSlideProps } from '../../interfaces/horoscopeInterface';

// import Box from '@mui/material/Box';
// import Tab from '@mui/material/Tab';
// import Tabs from '@mui/material/Tabs';
// import Typography from '@mui/material/Typography';

import interImg from '../../assets/images/music-game/interference.png';
import tabControlsImg from '../../assets/images/music-game/music-timeline/player-controls.png';
import tabBtnImg from '../../assets/images/music-game/music-timeline/tab-btn-1.png';
import tabContentImg from '../../assets/images/music-game/music-timeline/tab-content-1.png';
import titleImg from '../../assets/images/music-game/music-timeline/title.jpg';
import './musicGame.scss';

// interface TabPanelProps {
//   children?: React.ReactNode;
//   index: number;
//   value: number;
// }

// const TabPanel = (props: TabPanelProps) => {
//   const { children, value, index, ...other } = props;

//   return (
//     <div
//       role="tabpanel"
//       hidden={value !== index}
//       tabIndex={0}
//       id={`vertical-tabpanel-${index}`}
//       aria-labelledby={`vertical-tab-${index}`}
//       {...other}
//     >
//       {value === index && (
//         <Box sx={{ p: 3 }}>
//           <Typography>{children}</Typography>
//         </Box>
//       )}
//     </div>
//   );
// };

// const a11yProps = (index: number) => {
//   return {
//     id: `vertical-tab-${index}`,
//     'aria-controls': `vertical-tabpanel-${index}`,
//   };
// };

const MusicGameSlide = ({ sources, isActive }: HoroscopeSlideProps): JSX.Element => {
  return (
    <div className="swiper-music-slider">
      <motion.div
        className="swiper-music-card"
        id={String(`${sources.slide}`)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: isActive ? 1 : 0,
          opacity: isActive ? 1 : 0,
          transition: { duration: 0.5 },
        }}
      >
        <MouseParallaxChild className="music-frame" factorX={0.3} factorY={0.3}>
          <motion.div
            className="music-frame-container"
            initial={{ opacity: 0 }}
            animate={{
              opacity: isActive ? 1 : 0,
              transition: { duration: 0.5, delay: 2 },
            }}
          >
            {sources.numbers.map((item, i) => (
              <span key={i}>{item}</span>
            ))}
          </motion.div>
        </MouseParallaxChild>
        <motion.img
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: isActive ? 1 : 0,
            opacity: isActive ? 1 : 0,
            transition: { duration: 0.5, delay: 1 },
          }}
          className="music-dish"
          src={sources.dishSrc}
          alt="music-dish-img"
        />
        <motion.img
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: isActive ? 1 : 0,
            opacity: isActive ? 1 : 0,
            transition: { duration: 0.5, delay: 1.5 },
          }}
          className="music-img-title"
          src={sources.logoSrc}
          alt="music-img-title"
        />
      </motion.div>
    </div>
  );
};

const MusicGame = (): JSX.Element => {
  const slideData = useLoaderData() as HoroscopeSlideData[];
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<string>('tab0');
  // const [value, setValue] = useState(0);

  // const handleChange = (event: React.SyntheticEvent, newValue: number) => {
  //   setValue(newValue);
  // };

  return (
    <div className="music-game-container">
      <MouseParallaxContainer
        className="music-timeline-container"
        globalFactorX={0.1}
        globalFactorY={0.1}
      >
        <MouseParallaxChild factorX={0.2} factorY={0.2} className="timeline-title-section">
          <motion.img
            className="timeline-title-img"
            src={titleImg}
            alt="title"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1, transition: { delay: 1, duration: 1 } }}
          />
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
        </MouseParallaxChild>

        <section className="timeline-game-section">
          <MouseParallaxChild className="timeline-game-tabs" factorX={0.2} factorY={0.2}>
            {activeTab === 'tab0' && (
              <motion.div
                className="timeline-game-tab"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1, transition: { delay: 0, duration: 1 } }}
              >
                <div className="timeline-game-tab-img">
                  <img src={tabContentImg} alt="timeline-game-tab-img" />
                </div>
                <p className="timeline-game-tab-text">
                  <span>???????</span>
                  <span>??? ?????? ???(????)</span>
                </p>
                <div className="timeline-game-tab-img-controls">
                  <img src={tabControlsImg} alt="timeline-game-tab-img-controls" />
                </div>
              </motion.div>
            )}
            {activeTab === 'tab1' && (
              <motion.div
                className="timeline-game-tab"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1, transition: { delay: 0, duration: 1 } }}
              >
                <div className="timeline-game-tab-img">
                  <img src={tabContentImg} alt="timeline-game-tab-img" />
                </div>
                <p className="timeline-game-tab-text">
                  <span>Queen</span>
                  <span>Bohemian Rhapsody (1975)</span>
                </p>
                <div className="timeline-game-tab-img-controls">
                  <img src={tabControlsImg} alt="timeline-game-tab-img-controls" />
                </div>
              </motion.div>
            )}
            {activeTab === 'tab2' && (
              <motion.div
                className="timeline-game-tab"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1, transition: { delay: 0, duration: 1 } }}
              >
                <div className="timeline-game-tab-img">
                  <img src={tabContentImg} alt="timeline-game-tab-img" />
                </div>
                <p className="timeline-game-tab-text">
                  <span>Metallica</span>
                  <span>Bohemian Rhapsody (1975)</span>
                </p>
                <div className="timeline-game-tab-img-controls">
                  <img src={tabControlsImg} alt="timeline-game-tab-img-controls" />
                </div>
              </motion.div>
            )}
          </MouseParallaxChild>
          <MouseParallaxChild className="timeline-game-buttons" factorX={0.2} factorY={0.2}>
            <button
              className={activeTab === 'tab1' ? 'timeline-tab-btn active' : 'timeline-tab-btn'}
              onClick={() => setActiveTab('tab1')}
            >
              <span className="timeline-tab-btn-img">
                <img src={tabBtnImg} alt="" />
              </span>
              <span className="timeline-tab-btn-title">Трек 1</span>
            </button>
            <button
              className={activeTab === 'tab2' ? 'timeline-tab-btn active' : 'timeline-tab-btn'}
              onClick={() => setActiveTab('tab2')}
            >
              <span className="timeline-tab-btn-img">
                <img src={tabBtnImg} alt="" />
              </span>
              <span className="timeline-tab-btn-title">Трек 2</span>
            </button>
          </MouseParallaxChild>
        </section>
      </MouseParallaxContainer>

      <Swiper
        className="swiper-music"
        grabCursor={true}
        effect={'creative'}
        creativeEffect={{
          prev: {
            shadow: false,
            translate: [0, 0, -400],
          },
          next: {
            translate: ['100%', 0, 0],
          },
        }}
        modules={[EffectCreative, Keyboard]}
        centeredSlides
        keyboard={{ enabled: true }}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
      >
        {slideData.map((item, index) => (
          <SwiperSlide key={index}>
            <MouseParallaxContainer
              globalFactorX={0.1}
              globalFactorY={0.1}
              containerStyle={{ height: '100%' }}
            >
              <MusicGameSlide sources={item} isActive={index === activeIndex} />
            </MouseParallaxContainer>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default MusicGame;
