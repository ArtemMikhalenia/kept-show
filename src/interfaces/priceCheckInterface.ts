export interface PriceCheckInterface {
  lvl: number;
  grid: string;
  images: PriceImageInterface[];
}

export interface PriceImageInterface {
  id: string;
  src: string;
  cardGrid: string;
  clicked: boolean;
  hiddenSrc: string;
  hidden: boolean;
  status?: 'hidden' | 'revealed';
}
export interface PriceCheckSlideProps {
  cards: PriceImageInterface[];
  onOpenFullscreen: (card: PriceImageInterface) => void;
  isActive: boolean;
}
