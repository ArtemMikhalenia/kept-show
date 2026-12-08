import { Link } from 'react-router';
import type { JSX } from 'react/jsx-runtime';

import './cyberBtn.scss';

interface CyberBtnProps {
  link: string;
  title: string;
  //   isOpen: boolean;
  //   onClose: () => void;
  //   title?: string;
  //   children: ReactNode;
}

const CyberBtn = ({ link, title }: CyberBtnProps): JSX.Element => {
  return (
    <Link to={link} className="cybr-btn">
      {title}
      <span aria-hidden>_</span>
      <span aria-hidden className="cybr-btn__glitch">
        {title}
      </span>
      <span aria-hidden className="cybr-btn__tag">
        R25
      </span>
    </Link>
  );
};

export default CyberBtn;
