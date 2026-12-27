import { useEffect, useState } from 'react';

const DESIGN_WIDTH = 1920;
const DESIGN_HEIGHT = 1200;

const useStageScale = (mode: 'contain' | 'cover' = 'contain') => {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const update = () => {
      const scaleX = window.innerWidth / DESIGN_WIDTH;
      const scaleY = window.innerHeight / DESIGN_HEIGHT;
      setScale(mode === 'contain' ? Math.min(scaleX, scaleY) : Math.max(scaleX, scaleY));
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [mode]);

  return scale;
};

export default useStageScale;
