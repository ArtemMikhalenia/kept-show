import answer1 from '../assets/images/bar-game/1/1_glintwein.png';
import img1_1 from '../assets/images/bar-game/1/1.1.png';
import img1_2 from '../assets/images/bar-game/1/1.2.png';
import img1_3 from '../assets/images/bar-game/1/1.3.png';
import img1_4 from '../assets/images/bar-game/1/1.4.png';

import answer2 from '../assets/images/bar-game/2/2_egg-nog.png';
import img2_1 from '../assets/images/bar-game/2/2.1.png';
import img2_2 from '../assets/images/bar-game/2/2.2.png';
import img2_3 from '../assets/images/bar-game/2/2.3.png';
import img2_4 from '../assets/images/bar-game/2/2.4.png';
import type { BarInterface } from '../interfaces/barInterface';

export const barData: BarInterface[] = [
  {
    lvl: 0,
    answerImg: answer1,
    answerText: 'Глинтвейн',
    ingredients: [
      {
        src: img1_1,
      },
      {
        src: img1_2,
      },
      {
        src: img1_3,
      },
      {
        src: img1_4,
      },
    ],
  },
  {
    lvl: 1,
    answerImg: answer2,
    answerText: 'Эгг-ног',
    ingredients: [
      {
        src: img2_1,
      },
      {
        src: img2_2,
      },
      {
        src: img2_3,
      },
      {
        src: img2_4,
      },
    ],
  },
];
