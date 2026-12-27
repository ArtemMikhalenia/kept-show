import { useRef, useState } from 'react';
import { MouseParallaxChild, MouseParallaxContainer } from 'react-parallax-mouse';
import { useRouteLoaderData } from 'react-router';
import Snowfall from 'react-snowfall';
import type { JSX } from 'react/jsx-runtime';

import { motion } from 'motion/react';

import type { MusicSlideData5 } from '../../data/musicData';

import startsImg from '../../assets/images/music-game/blitz/stars.webp';
import interImg from '../../assets/images/music-game/interference.webp';
import endSound from '../../assets/sounds/music-game/blitz/end-timer.mp3';
import tickSound from '../../assets/sounds/music-game/blitz/timer.mp3';
import CountdownTimer from '../Timer/Timer';
import './musicGameRound5.scss';

const MusicGameRound5 = (): JSX.Element => {
  const data = useRouteLoaderData('round5') as MusicSlideData5[];

  const [activeTrackId, setActiveTrackId] = useState<string | null>(null);
  const [showArtist, setShowArtist] = useState<Record<string, boolean>>({});

  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleSelect = (btnId: string) => {
    const audio = audioRef.current;
    if (!audio) return;

    const track = data.find((item) => item.id === btnId);
    if (!track) return;

    if (activeTrackId === btnId) {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
        return;
      }

      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch((err) => {
          console.error('audio play failed:', err);
          setIsPlaying(false);
        });
      return;
    }

    audio.pause();
    audio.currentTime = 0;
    audio.src = track.audio;
    audio
      .play()
      .then(() => {
        setActiveTrackId(btnId);
        setIsPlaying(true);
      })
      .catch((err) => {
        console.error('audio play failed:', err);
        setActiveTrackId(null);
        setIsPlaying(false);
      });
  };

  const handleEnded = () => {
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
    }
  };

  const handleShowArtist = (btnId: string) => {
    setShowArtist((prev) => ({
      ...prev,
      [btnId]: !prev[btnId],
    }));
  };

  return (
    <div className="music-round5-container">
      <Snowfall
        color="rgba(255,255,255,0.5)"
        snowflakeCount={200}
        speed={[1, 1]}
        radius={[1, 4]}
        style={{ zIndex: 2 }}
      />
      <MouseParallaxContainer
        className="music-blitz-container"
        globalFactorX={0.1}
        globalFactorY={0.1}
      >
        <MouseParallaxChild factorX={0.5} factorY={0.5} className="stars">
          <motion.img
            src={startsImg}
            alt="stars"
            initial={{ opacity: 0, scale: 0, rotate: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: 20, transition: { delay: 2, duration: 1 } }}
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
        <audio ref={audioRef} preload="metadata" onEnded={handleEnded} />

        <section className="blitz-game-section">
          <MouseParallaxChild className="blitz-game-buttons" factorX={0.2} factorY={0.2}>
            {data.map((btn, i) => {
              const isActive = activeTrackId === btn.id;
              const isArtistVisible = Boolean(showArtist[btn.id]);
              return (
                <motion.button
                  key={btn.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1, transition: { delay: 1 * i, duration: 1 } }}
                  className={`blitz-block-btn${isActive ? ' active' : ''}${isActive && isPlaying ? ' playing' : ''}`}
                >
                  <span className="blitz-block-btn-play" onClick={() => handleSelect(btn.id)}>
                    {isActive && isPlaying ? '⏸' : '▶'}
                  </span>
                  <span className="blitz-block-btn-title">
                    {isArtistVisible ? btn.artist : btn.btnText}
                  </span>
                  <span className="blitz-block-btn-check" onClick={() => handleShowArtist(btn.id)}>
                    ✔
                  </span>
                </motion.button>
              );
            })}
          </MouseParallaxChild>
        </section>
      </MouseParallaxContainer>
      <div className="timer-block">
        <CountdownTimer duration={60} tickSound={tickSound} endSound={endSound} />
      </div>
    </div>
  );
};

export default MusicGameRound5;
