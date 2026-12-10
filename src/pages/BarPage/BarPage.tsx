import { useEffect, useMemo, useRef } from 'react';
import type { JSX } from 'react/jsx-runtime';
import './barPage.scss';
import { Link } from 'react-router';
import FlashAnim from '../../components/FlashAnim/FlashAnim';
import { sparkleData } from '../../data/sparkleData';
import Sparkle from '../../components/Sparkle/Sparkle';

const BarPage = (): JSX.Element => {
  const blockRef = useRef<HTMLDivElement>(null);
  const memoizedSparkles = useMemo(
    () =>
      sparkleData.map((sparkle, i) => (
        <Sparkle key={i} width={sparkle.width} height={sparkle.height} />
      )),
    [],
  );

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
    <div className="bar-page">
      <FlashAnim />
      <div className="bar-page-content">
        <div className="sparkles-container">{memoizedSparkles}</div>

        <div className="start-bar-game-btn-wrap">
          <Link to={'/game'} className="start-bar-game-btn">
            Начать игру
          </Link>
        </div>
      </div>
      <div className="layers" ref={blockRef}>
        <section className="layers-container">
          <div className="layers__item bar-background"></div>
        </section>
      </div>
    </div>
  );
};

export default BarPage;
