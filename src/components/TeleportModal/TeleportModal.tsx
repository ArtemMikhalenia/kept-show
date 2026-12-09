import { useEffect, useState, type JSX } from 'react';
import { IoCloseOutline } from 'react-icons/io5';
import img from '../../assets/images/icons/energy-orb.gif';
import './teleportModal.scss';
import { Link } from 'react-router';

type TeleportModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
};

const TeleportModal = ({ isOpen, onClose, onOpen }: TeleportModalProps): JSX.Element => {
  const [isClosing, setIsClosing] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      setIsClosing(false);
    }
  }, [isOpen]);

  const handleClose = () => {
    if (isClosing) return;
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      setShouldRender(false);
      onClose();
    }, 1000);
  };

  return (
    <>
      <button className="ai-orb" onClick={onOpen}>
        <img src={img} alt="ai-orb" />
      </button>

      {shouldRender && (
        <div className={`teleport-modal-container ${isClosing ? 'out' : ''}`}>
          <div
            className={`teleport-modal-background ${isClosing ? 'out' : ''}`}
            onClick={handleClose}
          ></div>
          <div className={`teleport-modal ${isClosing ? 'out' : ''}`}>
            <div className="teleport-modal-header">
              <h2 className="teleport-modal-header-text">Выбрать пункт назначения</h2>
              <button className="teleport-modal-close-btn" onClick={handleClose}>
                <IoCloseOutline size={'24px'} color={'#2a2d3a'} />
              </button>
            </div>
            <div className="teleport-modal-content">
              <Link to={'/loading'} className="teleport-modal-btn">
                Полет в космос
              </Link>
              <Link to={'/loading'} className="teleport-modal-btn">
                Титаник
              </Link>
              <Link to={'/loading'} className="teleport-modal-btn">
                Полет нормальный
              </Link>
              <Link to={'/loading'} className="teleport-modal-btn">
                Полет нормальный
              </Link>
              <Link to={'/loading'} className="teleport-modal-btn">
                Полет нормальный
              </Link>
              <Link to={'/loading'} className="teleport-modal-btn">
                Полет нормальный
              </Link>
              <Link to={'/loading'} className="teleport-modal-btn">
                Свет в конце туннеля
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TeleportModal;
