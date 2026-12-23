export interface HoroscopeSlideData {
  slide: number;
  numbers: number[];
  dishSrc: string;
  logoSrc: string;
}

export interface HoroscopeSlideProps {
  sources: HoroscopeSlideData;
  isActive: boolean;
}
