import type { AIErrorInterface } from '../interfaces/aiErrorInterface';

import answer1 from '../assets/images/ai-error-game/1.webp';
import answer2 from '../assets/images/ai-error-game/2.webp';
import answer3 from '../assets/images/ai-error-game/3.webp';
import answer4 from '../assets/images/ai-error-game/4.webp';
import answer5 from '../assets/images/ai-error-game/5.webp';
import answer6 from '../assets/images/ai-error-game/6.webp';
import answer7 from '../assets/images/ai-error-game/7.webp';
import answer8 from '../assets/images/ai-error-game/8.webp';
import answer9 from '../assets/images/ai-error-game/9.webp';
import answer10 from '../assets/images/ai-error-game/10.webp';
import answer11 from '../assets/images/ai-error-game/11.webp';
import answer12 from '../assets/images/ai-error-game/12.webp';

export const aiErrorData: AIErrorInterface[] = [
  {
    lvl: 0,
    answerImages: [
      { id: '0-0', src: answer1, status: 'hidden' },
      { id: '0-1', src: answer2, status: 'hidden' },
      { id: '0-2', src: answer3, status: 'hidden' },
      { id: '0-3', src: answer4, status: 'hidden' },
      { id: '0-4', src: answer5, status: 'hidden' },
      { id: '0-5', src: answer6, status: 'hidden' },
    ],
  },
  {
    lvl: 1,
    answerImages: [
      { id: '1-0', src: answer7, status: 'hidden' },
      { id: '1-1', src: answer8, status: 'hidden' },
      { id: '1-2', src: answer9, status: 'hidden' },
      { id: '1-3', src: answer10, status: 'hidden' },
      { id: '1-4', src: answer11, status: 'hidden' },
      { id: '1-5', src: answer12, status: 'hidden' },
    ],
  },
];
