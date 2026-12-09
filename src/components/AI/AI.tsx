import type { JSX } from 'react/jsx-runtime';

import './ai.scss';

import img from '../../assets/images/icons/energy-orb.gif';

type AIProps = {
  onClick: () => void;
};

const AI = ({ onClick }: AIProps): JSX.Element => {
  console.log(onClick);
  return (
    <button className="ai-orb" onClick={onClick}>
      <img src={img} alt="ai-orb" />
    </button>
  );
};

export default AI;
