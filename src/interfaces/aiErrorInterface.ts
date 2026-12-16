export interface AIErrorInterface {
  lvl: number;
  answerImages: AIImageInterface[];
}

export interface AIImageInterface {
  id: string;
  src: string;
  clicked: boolean;
}

export interface AIErrorSlideProps {
  cards: AIImageInterface[];
  onOpenFullscreen: (card: AIImageInterface) => void;
  isActive: boolean;
}
