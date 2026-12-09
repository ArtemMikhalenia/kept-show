import { useEffect, useState, type JSX } from 'react';
import { IoCloseOutline } from 'react-icons/io5';
import img from '../../assets/images/icons/energy-orb.gif';
import './teleportModal.scss';
import { Link } from 'react-router';

type TeleportModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
  onTeleport: (location: string) => void;
};

const LOCATIONS = [
  { id: 'bar', label: 'Полет в бар' },
  { id: 'bar1', label: 'Титаник' },
  { id: 'normal', label: 'Полет нормальный' },
  { id: 'normal2', label: 'Полет нормальный' },
  { id: 'normal3', label: 'Полет нормальный' },
  { id: 'normal4', label: 'Полет нормальный' },
  { id: 'tunnel', label: 'Свет в конце туннеля' },
] as const;

const TeleportModal = ({
  isOpen,
  onClose,
  onOpen,
  onTeleport,
}: TeleportModalProps): JSX.Element => {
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

  const handleSelect = (locationId: string) => {
    if (isClosing) return;
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      setShouldRender(false);
      onTeleport(locationId);
    }, 600);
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
              {LOCATIONS.map((loc) => (
                <button
                  key={loc.id}
                  className="teleport-modal-btn"
                  onClick={() => handleSelect(loc.id)}
                >
                  {loc.label}
                </button>
              ))}
              {/* <Link to={'/bar'} className="teleport-modal-btn">
                Полет в бар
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
              </Link> */}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TeleportModal;
