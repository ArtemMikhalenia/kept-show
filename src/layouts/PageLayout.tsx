import { useEffect, useRef } from 'react';
import { Link, Outlet, useLocation } from 'react-router';

import { motion } from 'motion/react';

import aiErrorGameBg from '../assets/images/ai-error-game/bg/bg.webp';
import musicBlackBg from '../assets/images/backgrounds/music-page/bg.webp';
import priceCheckGameBg from '../assets/images/price-check-game/bg/bg.webp';
import aiErrorBg from '../assets/videos/ai-error-page/bg.mp4';
import barGameBg from '../assets/videos/bar-page/bg.mp4';
import birthdayBg from '../assets/videos/birthday-page/bg.mp4';
import horoscopeGameBg from '../assets/videos/horoscope-page/bg-game.mp4';
import horoscopeBg from '../assets/videos/horoscope-page/bg.mp4';
import prevHoroscopeBg from '../assets/videos/horoscope-page/prev-bg.mp4';
import lunchBg from '../assets/videos/lunch-page/bg.mp4';
import memeBG from '../assets/videos/meme-page/bg.mp4';
import musicBg from '../assets/videos/music-page/bg.mp4';
import netflixGameBg from '../assets/videos/netflix-page/bg-game.mp4';
import netflixBg from '../assets/videos/netflix-page/bg.mp4';
import priceCheckBg from '../assets/videos/price-check-page/bg.mp4';
import relaxBg from '../assets/videos/relax-page/bg.mp4';
import resultsBg from '../assets/videos/results-page/bg.mp4';
import shlakoblockBg from '../assets/videos/shlakoblock-page/bg.mp4';
import starsBg from '../assets/videos/stars-page/bg.mp4';
import './pageLayout.scss';

type BackgroundMedia = { src: string; type: 'video' | 'image' };

const LOCATION_BACKGROUNDS: Record<string, BackgroundMedia> = {
  bar: { src: barGameBg, type: 'video' },
  'bar/game': { src: barGameBg, type: 'video' },
  'bar/results': { src: resultsBg, type: 'video' },
  lunch: { src: lunchBg, type: 'video' },
  birthday: { src: birthdayBg, type: 'video' },
  'ai-error': { src: aiErrorBg, type: 'video' },
  'ai-error/game': { src: aiErrorGameBg, type: 'image' },
  'ai-error/results': { src: resultsBg, type: 'video' },
  'price-check': { src: priceCheckBg, type: 'video' },
  'price-check/game': { src: priceCheckGameBg, type: 'image' },
  'price-check/results': { src: resultsBg, type: 'video' },
  shlakoblock: { src: shlakoblockBg, type: 'video' },
  'shlakoblock/game': { src: shlakoblockBg, type: 'video' },
  'shlakoblock/results': { src: resultsBg, type: 'video' },
  meme: { src: memeBG, type: 'video' },
  'meme/game': { src: memeBG, type: 'video' },
  'meme/results': { src: resultsBg, type: 'video' },
  stars: { src: starsBg, type: 'video' },
  netflix: { src: netflixBg, type: 'video' },
  'netflix/game': { src: netflixGameBg, type: 'video' },
  'netflix/results': { src: resultsBg, type: 'video' },
  'prev-horoscope': { src: prevHoroscopeBg, type: 'video' },
  horoscope: { src: horoscopeBg, type: 'video' },
  'horoscope/game': { src: horoscopeGameBg, type: 'video' },
  music: { src: musicBg, type: 'video' },
  'music/round1': { src: musicBlackBg, type: 'image' },
  'music/round1/game': { src: musicBlackBg, type: 'image' },
  'music/round2': { src: musicBlackBg, type: 'image' },
  'music/round2/game': { src: musicBlackBg, type: 'image' },
  'music/round3': { src: musicBlackBg, type: 'image' },
  'music/round3/game': { src: musicBlackBg, type: 'image' },
  'music/round4': { src: musicBlackBg, type: 'image' },
  'music/round4/game': { src: musicBlackBg, type: 'image' },
  'music/round5': { src: musicBlackBg, type: 'image' },
  'music/round5/instruction': { src: musicBlackBg, type: 'image' },
  'music/round5/game': { src: musicBlackBg, type: 'image' },
  'music/results': { src: resultsBg, type: 'video' },
  relax: { src: relaxBg, type: 'video' },
};

type NextPageLink = { link: string };

const NEXT_LINK: Record<string, NextPageLink> = {
  '': { link: '/' },
  'bar/game': { link: '/bar/results' },
  'ai-error/game': { link: '/ai-error/results' },
  'price-check/game': { link: '/price-check/results' },
  'shlakoblock/game': { link: '/shlakoblock/results' },
  'meme/game': { link: '/meme/results' },
  'prev-horoscope': { link: '/horoscope' },
  'netflix/game': { link: '/netflix/results' },
  'horoscope/game': { link: '/teleport' },
  'music/round1/game': { link: '/music/round2' },
  'music/round2/game': { link: '/music/round3' },
  'music/round3/game': { link: '/music/round4' },
  'music/round4/game': { link: '/music/round5' },
  'music/round5/game': { link: '/music/results' },
};

const PageLayout = () => {
  const location = useLocation();
  const blockRef = useRef<HTMLDivElement>(null);
  const currentLocation: string = location.pathname.slice(1);

  const media = LOCATION_BACKGROUNDS[currentLocation] ?? LOCATION_BACKGROUNDS[''];

  const nextLink = NEXT_LINK[currentLocation] ?? NEXT_LINK[''];

  useEffect(() => {
    const el = blockRef.current;

    if (!el) return;

    const handleMouseMove = (e: MouseEvent) => {
      el.style.setProperty('--move-x', `${(e.clientX - window.innerWidth / 2) * -0.0025}deg`);
      el.style.setProperty('--move-y', `${(e.clientY - window.innerHeight / 2) * 0.01}deg`);
    };
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <motion.div
      className="page-layout"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.2 } }}
    >
      <div className="layout-layers" ref={blockRef}>
        <section className="layout-layers-container">
          <div className="layout-layers__item layout-layers-background">
            {media.type === 'video' ? (
              <video src={media.src} autoPlay loop muted playsInline preload="metadata" />
            ) : (
              <img src={media.src} alt="layout-bg" />
            )}
          </div>
        </section>
      </div>
      <Outlet />
      {(currentLocation.split('/').includes('game') ||
        (media.src !== '' && currentLocation.split('-').includes('prev'))) && (
        <motion.div
          className="next-page-container"
          initial={{ opacity: 0, y: '100%' }}
          animate={{ opacity: 1, y: 0, transition: { delay: 1, duration: 1 } }}
        >
          <Link to={nextLink.link} className="link-next-page">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </Link>
        </motion.div>
      )}
    </motion.div>
  );
};

export default PageLayout;
