import type { JSX } from 'react/jsx-runtime';

import img from '../../assets/images/icons/energy-orb.gif';
import './ai.scss';

type AIProps = {
  onClick: () => void;
};

const AI = ({ onClick }: AIProps): JSX.Element => {
  return (
    <button className="ai-orb" onClick={onClick}>
      <img src={img} alt="ai-orb" />
    </button>
  );
};

export default AI;
