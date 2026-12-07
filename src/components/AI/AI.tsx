import type { JSX } from 'react/jsx-runtime';

import './ai.scss';

import img from '../../assets/images/icons/energy-orb.gif';

const AI = (): JSX.Element => {
  return <img className="ai-orb" src={img} alt="ai-orb" />;
};

export default AI;
