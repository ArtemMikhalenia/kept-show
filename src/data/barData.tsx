import type { BarInterface } from '../interfaces/barInterface';

import img1_1 from '../assets/images/bar-game/1/1.1.webp';
import img1_2 from '../assets/images/bar-game/1/1.2.webp';
import img1_3 from '../assets/images/bar-game/1/1.3.webp';
import img1_4 from '../assets/images/bar-game/1/1.4.webp';
import answer1 from '../assets/images/bar-game/1/1_glintwein.webp';
import img2_1 from '../assets/images/bar-game/2/2.1.webp';
import img2_2 from '../assets/images/bar-game/2/2.2.webp';
import img2_3 from '../assets/images/bar-game/2/2.3.webp';
import img2_4 from '../assets/images/bar-game/2/2.4.webp';
import answer2 from '../assets/images/bar-game/2/2_egg-nog.webp';
import img3_1 from '../assets/images/bar-game/3/3.1.webp';
import img3_2 from '../assets/images/bar-game/3/3.2.webp';
import img3_3 from '../assets/images/bar-game/3/3.3.webp';
import img3_4 from '../assets/images/bar-game/3/3.4.webp';
import answer3 from '../assets/images/bar-game/3/3_white_russian.webp';
import img4_1 from '../assets/images/bar-game/4/4.1.webp';
import img4_2 from '../assets/images/bar-game/4/4.2.webp';
import img4_3 from '../assets/images/bar-game/4/4.3.webp';
import img4_4 from '../assets/images/bar-game/4/4.4.webp';
import answer4 from '../assets/images/bar-game/4/4_sangria.webp';
import img5_1 from '../assets/images/bar-game/5/5.1.webp';
import img5_2 from '../assets/images/bar-game/5/5.2.webp';
import img5_3 from '../assets/images/bar-game/5/5.3.webp';
import img5_4 from '../assets/images/bar-game/5/5.4.webp';
import answer5 from '../assets/images/bar-game/5/5_irich_coffee.webp';
import img6_1 from '../assets/images/bar-game/6/6.1.webp';
import img6_2 from '../assets/images/bar-game/6/6.2.webp';
import img6_3 from '../assets/images/bar-game/6/6.3.webp';
import img6_4 from '../assets/images/bar-game/6/6.4.webp';
import answer6 from '../assets/images/bar-game/6/6_krambambulya.webp';
import img7_1 from '../assets/images/bar-game/7/7.1.webp';
import img7_2 from '../assets/images/bar-game/7/7.2.webp';
import img7_3 from '../assets/images/bar-game/7/7.3.webp';
import img7_4 from '../assets/images/bar-game/7/7.4.webp';
import answer7 from '../assets/images/bar-game/7/7_old-fashion.webp';
import img8_1 from '../assets/images/bar-game/8/8.1.webp';
import img8_2 from '../assets/images/bar-game/8/8.2.webp';
import img8_3 from '../assets/images/bar-game/8/8.3.webp';
import img8_4 from '../assets/images/bar-game/8/8.4.webp';
import answer8 from '../assets/images/bar-game/8/8_negroni.webp';
import img9_1 from '../assets/images/bar-game/9/9.1.webp';
import img9_2 from '../assets/images/bar-game/9/9.2.webp';
import img9_3 from '../assets/images/bar-game/9/9.3.webp';
import answer9 from '../assets/images/bar-game/9/9_daikiri.webp';
import img10_1 from '../assets/images/bar-game/10/10.1.webp';
import img10_2 from '../assets/images/bar-game/10/10.2.webp';
import img10_3 from '../assets/images/bar-game/10/10.3.webp';
import answer10 from '../assets/images/bar-game/10/10_kir_royal.webp';
import img11_1 from '../assets/images/bar-game/11/11.1.webp';
import img11_2 from '../assets/images/bar-game/11/11.2.webp';
import img11_3 from '../assets/images/bar-game/11/11.3.webp';
import img11_4 from '../assets/images/bar-game/11/11.4.webp';
import answer11 from '../assets/images/bar-game/11/11_kokito.webp';
import img12_1 from '../assets/images/bar-game/12/12.1.webp';
import img12_2 from '../assets/images/bar-game/12/12.2.webp';
import img12_3 from '../assets/images/bar-game/12/12.3.webp';
import img12_4 from '../assets/images/bar-game/12/12.4.webp';
import answer12 from '../assets/images/bar-game/12/12_vasseil.webp';
import img13_1 from '../assets/images/bar-game/13/13.1.webp';
import img13_2 from '../assets/images/bar-game/13/13.2.webp';
import img13_3 from '../assets/images/bar-game/13/13.3.webp';
import answer13 from '../assets/images/bar-game/13/13_bombardino.webp';
import img14_1 from '../assets/images/bar-game/14/14.1.webp';
import img14_2 from '../assets/images/bar-game/14/14.2.webp';
import img14_3 from '../assets/images/bar-game/14/14.3.webp';
import img14_4 from '../assets/images/bar-game/14/14.4.webp';
import answer14 from '../assets/images/bar-game/14/14_gleg.webp';
import img15_1 from '../assets/images/bar-game/15/15.1.webp';
import img15_2 from '../assets/images/bar-game/15/15.2.webp';
import img15_3 from '../assets/images/bar-game/15/15.3.webp';
import img15_4 from '../assets/images/bar-game/15/15.4.webp';
import answer15 from '../assets/images/bar-game/15/15_cola-de-mono.webp';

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
  {
    lvl: 2,
    answerImg: answer3,
    answerText: 'Белый русский',
    ingredients: [
      {
        src: img3_1,
      },
      {
        src: img3_2,
      },
      {
        src: img3_3,
      },
      {
        src: img3_4,
      },
    ],
  },
  {
    lvl: 3,
    answerImg: answer4,
    answerText: 'Сангрия',
    ingredients: [
      {
        src: img4_1,
      },
      {
        src: img4_2,
      },
      {
        src: img4_3,
      },
      {
        src: img4_4,
      },
    ],
  },
  {
    lvl: 4,
    answerImg: answer5,
    answerText: 'Ирландский кофе',
    ingredients: [
      {
        src: img5_1,
      },
      {
        src: img5_2,
      },
      {
        src: img5_3,
      },
      {
        src: img5_4,
      },
    ],
  },
  {
    lvl: 5,
    answerImg: answer6,
    answerText: 'Крамбамбуля',
    ingredients: [
      {
        src: img6_1,
      },
      {
        src: img6_2,
      },
      {
        src: img6_3,
      },
      {
        src: img6_4,
      },
    ],
  },
  {
    lvl: 6,
    answerImg: answer7,
    answerText: 'Олд-фэшн',
    ingredients: [
      {
        src: img7_1,
      },
      {
        src: img7_2,
      },
      {
        src: img7_3,
      },
      {
        src: img7_4,
      },
    ],
  },
  {
    lvl: 7,
    answerImg: answer8,
    answerText: 'Негрони',
    ingredients: [
      {
        src: img8_1,
      },
      {
        src: img8_2,
      },
      {
        src: img8_3,
      },
      {
        src: img8_4,
      },
    ],
  },
  {
    lvl: 8,
    answerImg: answer9,
    answerText: 'Дайкири',
    ingredients: [
      {
        src: img9_1,
      },
      {
        src: img9_2,
      },
      {
        src: img9_3,
      },
    ],
  },
  {
    lvl: 9,
    answerImg: answer10,
    answerText: 'Кир-Рояль',
    ingredients: [
      {
        src: img10_1,
      },
      {
        src: img10_2,
      },
      {
        src: img10_3,
      },
    ],
  },
  {
    lvl: 10,
    answerImg: answer11,
    answerText: 'Кокито',
    ingredients: [
      {
        src: img11_1,
      },
      {
        src: img11_2,
      },
      {
        src: img11_3,
      },
      {
        src: img11_4,
      },
    ],
  },
  {
    lvl: 11,
    answerImg: answer12,
    answerText: 'Рождественский пунш Вассейл',
    ingredients: [
      {
        src: img12_1,
      },
      {
        src: img12_2,
      },
      {
        src: img12_3,
      },
      {
        src: img12_4,
      },
    ],
  },
  {
    lvl: 12,
    answerImg: answer13,
    answerText: 'Бомбардино',
    ingredients: [
      {
        src: img13_1,
      },
      {
        src: img13_2,
      },
      {
        src: img13_3,
      },
    ],
  },
  {
    lvl: 13,
    answerImg: answer14,
    answerText: 'Глёг',
    ingredients: [
      {
        src: img14_1,
      },
      {
        src: img14_2,
      },
      {
        src: img14_3,
      },
      {
        src: img14_4,
      },
    ],
  },
  {
    lvl: 14,
    answerImg: answer15,
    answerText: 'Кола-де-Моно',
    ingredients: [
      {
        src: img15_1,
      },
      {
        src: img15_2,
      },
      {
        src: img15_3,
      },
      {
        src: img15_4,
      },
    ],
  },
];
