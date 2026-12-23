import type { JSX } from 'react/jsx-runtime';

import FlashAnim from '../../components/FlashAnim/FlashAnim';

import './prevHoroscopePage.scss';

const PrevHoroscopePage = (): JSX.Element => {
  return (
    <div className="prev-horoscope-page">
      <FlashAnim />
    </div>
  );
};

export default PrevHoroscopePage;
