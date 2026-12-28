export interface BarInterface {
  lvl: number;
  answerImg: string;
  answerText: string;
  ingredients: IngredientsInterface[];
}

export interface IngredientsInterface {
  src: string;
}

export interface BarSlideProps {
  level: BarInterface;
  isActive: boolean;
  playShaker: () => void;
}
