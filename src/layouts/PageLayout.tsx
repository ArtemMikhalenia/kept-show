import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Outlet, useLocation } from 'react-router';

import barGameBg from '../assets/images/bar-game/bar_background.jpg';

import './pageLayout.scss';

const PageLayout = () => {
  const location = useLocation();
  const blockRef = useRef<HTMLDivElement>(null);
  const [background, setBackground] = useState<string>('');
  const currentLocation: string = location.pathname.slice(1);

  useEffect(() => {
    if (currentLocation === 'bar') {
      setBackground(barGameBg);
    } else if (currentLocation === 'bar/game') {
      setBackground(barGameBg);
    }
  }, [currentLocation]);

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
          <div
            className="layout-layers__item layout-layers-background"
            style={{
              backgroundImage: `url("${background}")`,
            }}
          ></div>
        </section>
      </div>
      <Outlet />
    </motion.div>
  );
};

export default PageLayout;
