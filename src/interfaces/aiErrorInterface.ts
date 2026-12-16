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
  onToggle: (card: AIImageInterface) => void;
  onOpenFullscreen: (card: AIImageInterface) => void;
  isActive: boolean;
}
