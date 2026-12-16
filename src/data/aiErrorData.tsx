import type { AIErrorInterface } from '../interfaces/aiErrorInterface';

import answer1 from '../assets/images/ai-error-game/1.png';
import answer2 from '../assets/images/ai-error-game/2.png';
import answer3 from '../assets/images/ai-error-game/3.png';
import answer4 from '../assets/images/ai-error-game/4.png';
import answer5 from '../assets/images/ai-error-game/5.png';
import answer6 from '../assets/images/ai-error-game/6.jpg';
import answer7 from '../assets/images/ai-error-game/7.png';
import answer8 from '../assets/images/ai-error-game/8.jpg';
import answer9 from '../assets/images/ai-error-game/9.png';
import answer10 from '../assets/images/ai-error-game/10.png';
import answer11 from '../assets/images/ai-error-game/11.jpg';
import answer12 from '../assets/images/ai-error-game/12.jpg';

export const aiErrorData: AIErrorInterface[] = [
  {
    lvl: 0,
    answerImages: [
      { id: '0-0', src: answer1, clicked: false },
      { id: '0-1', src: answer2, clicked: false },
      { id: '0-2', src: answer3, clicked: false },
      { id: '0-3', src: answer4, clicked: false },
      { id: '0-4', src: answer5, clicked: false },
      { id: '0-5', src: answer6, clicked: false },
    ],
  },
  {
    lvl: 1,
    answerImages: [
      { id: '1-0', src: answer7, clicked: false },
      { id: '1-1', src: answer8, clicked: false },
      { id: '1-2', src: answer9, clicked: false },
      { id: '1-3', src: answer10, clicked: false },
      { id: '1-4', src: answer11, clicked: false },
      { id: '1-5', src: answer12, clicked: false },
    ],
  },
];
