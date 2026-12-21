export interface MemeInterface {
  id: number;
  src: string;
  status?: 'hidden' | 'revealed';
}

export interface MemeSlideProps {
  card: MemeInterface;
  isActive: boolean;
  onToggle: (id: number) => void;
}
