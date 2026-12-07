import { Link } from 'react-router';
import type { JSX } from 'react/jsx-runtime';

const CyberBtn = (): JSX.Element => {
  return (
    <Link to={''} className="cybr-btn">
      Телепорт<span aria-hidden>_</span>
      <span aria-hidden className="cybr-btn__glitch">
        Телепорт
      </span>
      <span aria-hidden className="cybr-btn__tag">
        R25
      </span>
    </Link>
  );
};

export default CyberBtn;
