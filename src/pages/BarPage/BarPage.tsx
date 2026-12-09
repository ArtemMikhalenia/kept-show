import { useEffect, useRef } from 'react';
import type { JSX } from 'react/jsx-runtime';
import './barPage.scss';
import { Link, Navigate, useParams } from 'react-router';


const BarPage = (): JSX.Element => {
  const blockRef = useRef<HTMLDivElement>(null);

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
      <div className="bar-page-content">
        <Link to={'/game'} className="start-bar-game-btn">
          Начать игру
        </Link>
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
