import { useEffect } from 'react';
import type { JSX } from 'react/jsx-runtime';

import FlashAnim from '../../components/FlashAnim/FlashAnim';

import teleportSound from '../../assets/sounds/teleport_2.mp3';
import { useSound } from '../../hooks/useSound';
import './prevHoroscopePage.scss';

const PrevHoroscopePage = (): JSX.Element => {
  const { play: teleport } = useSound(teleportSound, 0.25);
  useEffect(() => {
    teleport();
  }, []);
  return (
    <div className="prev-horoscope-page">
      <FlashAnim />
    </div>
  );
};

export default PrevHoroscopePage;
