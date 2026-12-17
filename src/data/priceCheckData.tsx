import type { PriceCheckInterface } from '../interfaces/priceCheckInterface';

import img1 from '../assets/images/price-check-game/level-hidden/1_h.png';
import img2 from '../assets/images/price-check-game/level-hidden/2_h.png';
import img3 from '../assets/images/price-check-game/level-hidden/3_h.png';
import img4 from '../assets/images/price-check-game/level-hidden/4_h.png';
import img5 from '../assets/images/price-check-game/level-hidden/5_h.png';
import img6 from '../assets/images/price-check-game/level-hidden/6_h.png';
import img7 from '../assets/images/price-check-game/level-hidden/7_h.png';
import img8 from '../assets/images/price-check-game/level-hidden/8_h.png';
import img9 from '../assets/images/price-check-game/level-hidden/9_h.png';
import img10 from '../assets/images/price-check-game/level-hidden/10_h.png';
import img11 from '../assets/images/price-check-game/level-hidden/11_h.png';
import img12 from '../assets/images/price-check-game/level-hidden/12_h.png';
import img13 from '../assets/images/price-check-game/level-hidden/13_h.png';
import img14 from '../assets/images/price-check-game/level-hidden/14_h.png';
import img15 from '../assets/images/price-check-game/level-hidden/15_h.png';
import img16 from '../assets/images/price-check-game/level-hidden/16_h.png';
import img1_1 from '../assets/images/price-check-game/level/1.jpg';
import img2_1 from '../assets/images/price-check-game/level/2.png';
import img3_1 from '../assets/images/price-check-game/level/3.png';
import img4_1 from '../assets/images/price-check-game/level/4.png';
import img5_1 from '../assets/images/price-check-game/level/5.png';
import img6_1 from '../assets/images/price-check-game/level/6.png';
import img7_1 from '../assets/images/price-check-game/level/7.png';
import img8_1 from '../assets/images/price-check-game/level/8.jpg';
import img9_1 from '../assets/images/price-check-game/level/9.png';
import img10_1 from '../assets/images/price-check-game/level/10.jpg';
import img11_1 from '../assets/images/price-check-game/level/11.jpg';
import img12_1 from '../assets/images/price-check-game/level/12.jpg';
import img13_1 from '../assets/images/price-check-game/level/13.jpg';
import img14_1 from '../assets/images/price-check-game/level/14.png';
import img15_1 from '../assets/images/price-check-game/level/15.png';
import img16_1 from '../assets/images/price-check-game/level/16.jpg';

export const priceCheckData: PriceCheckInterface[] = [
  {
    lvl: 0,
    grid: 'grid-1',
    images: [
      {
        id: '0-1',
        src: img1,
        cardGrid: 'side',
        clicked: false,
        hiddenSrc: img1_1,
        status: 'hidden',
      },
      {
        id: '0-2',
        src: img2,
        cardGrid: 'top',
        clicked: false,
        hiddenSrc: img2_1,
        status: 'hidden',
      },
      {
        id: '0-3',
        src: img3,
        cardGrid: 'bottom',
        clicked: false,
        hiddenSrc: img3_1,
        status: 'hidden',
      },
    ],
  },
  {
    lvl: 1,
    grid: 'grid-2',
    images: [
      {
        id: '1-1',
        src: img4,
        cardGrid: '',
        clicked: false,
        hiddenSrc: img4_1,
        status: 'hidden',
      },
      {
        id: '1-2',
        src: img5,
        cardGrid: '',
        clicked: false,
        hiddenSrc: img5_1,
        status: 'hidden',
      },
      {
        id: '1-3',
        src: img6,
        cardGrid: '',
        clicked: false,
        hiddenSrc: img6_1,
        status: 'hidden',
      },
      {
        id: '1-4',
        src: img7,
        cardGrid: '',
        clicked: false,
        hiddenSrc: img7_1,
        status: 'hidden',
      },
      {
        id: '1-5',
        src: img8,
        cardGrid: '',
        clicked: false,
        hiddenSrc: img8_1,
        status: 'hidden',
      },
      {
        id: '1-6',
        src: img9,
        cardGrid: '',
        clicked: false,
        hiddenSrc: img9_1,
        status: 'hidden',
      },
    ],
  },
  {
    lvl: 2,
    grid: 'grid-3',
    images: [
      {
        id: '2-1',
        src: img10,
        cardGrid: 'grid-3',
        clicked: false,
        hiddenSrc: img10_1,
        status: 'hidden',
      },
      {
        id: '2-2',
        src: img11,
        cardGrid: 'grid-3',
        clicked: false,
        hiddenSrc: img11_1,
        status: 'hidden',
      },
      {
        id: '2-3',
        src: img12,
        cardGrid: 'grid-3',
        clicked: false,
        hiddenSrc: img12_1,
        status: 'hidden',
      },
      {
        id: '2-4',
        src: img13,
        cardGrid: 'grid-3',
        clicked: false,
        hiddenSrc: img13_1,
        status: 'hidden',
      },
    ],
  },
  {
    lvl: 3,
    grid: 'grid-4',
    images: [
      {
        id: '3-1',
        src: img14,
        cardGrid: 'top',
        clicked: false,
        hiddenSrc: img14_1,
        status: 'hidden',
      },
      {
        id: '3-2',
        src: img15,
        cardGrid: 'side',
        clicked: false,
        hiddenSrc: img15_1,
        status: 'hidden',
      },
      {
        id: '3-3',
        src: img16,
        cardGrid: 'bottom',
        clicked: false,
        hiddenSrc: img16_1,
        status: 'hidden',
      },
    ],
  },
];
