import type { CSSProperties } from 'react';
import { CirclesWithBar } from 'react-loader-spinner';

const wrapperStyle: CSSProperties = {
  display: 'flex',
  justifyContent: 'center',
  position: 'relative',
  width: '100dvw',
  height: '100dvh',
  zIndex: '100',
};

const Loader = () => {
  return (
    <CirclesWithBar
      height="90"
      width="90"
      color="#0df2f2"
      outerCircleColor="#ff2a6d"
      innerCircleColor="#ff2a6d"
      barColor="#0df2f2"
      ariaLabel="circles-with-bar-loading"
      visible
      wrapperStyle={wrapperStyle}
    />
  );
};

export default Loader;
