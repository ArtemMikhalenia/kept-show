import { type JSX, useEffect, useRef, useState } from 'react';
import { IoCloseOutline } from 'react-icons/io5';
import { useLocation } from 'react-router';

import img from '../../assets/images/icons/energy-orb.gif';
import './teleportModal.scss';

type TeleportModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
  onTeleport: (location: string) => void;
};

const LOCATIONS = [
  { id: '1', label: 'Новогодний гороскоп' }, //обновить
  { id: '2', label: 'Netflix' }, //обновить
  { id: '3', label: 'Звезды в эфире' }, //обновить
  { id: '4', label: 'Шлакоблокунь' }, //обновить
  { id: 'lunch', label: 'Обед+Конкурс мемов' },
  { id: '5', label: 'Угадай мелодию' }, //обновить
  { id: 'birthday', label: 'День рождения' },
  { id: '7', label: 'Мем по фону' }, //обновить
  { id: '8', label: 'AI ERROR DETECTOR' }, //обновить
  { id: 'bar', label: 'Новогодний бар' },
  { id: '9', label: 'Price check' }, //обновить
  { id: '10', label: 'Новогодний релакс' }, //обновить
  { id: 'teleport', label: 'В лабораторию' },
  { id: '/', label: 'В город' },
] as const;

const TeleportModal = ({
  isOpen,
  onClose,
  onOpen,
  onTeleport,
}: TeleportModalProps): JSX.Element => {
  const [isClosing, setIsClosing] = useState(false);
  const location = useLocation();
  const currentLocation = location.pathname.split('/')[1] || '/';

  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const selectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const shouldRender = isOpen || isClosing;

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      if (selectTimerRef.current) clearTimeout(selectTimerRef.current);
    };
  }, []);

  const handleClose = () => {
    if (isClosing) return;
    setIsClosing(true);
    closeTimerRef.current = setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 1000);
  };

  const handleSelect = (locationId: string) => {
    if (isClosing) return;
    setIsClosing(true);

    if (locationId === currentLocation) {
      selectTimerRef.current = setTimeout(() => {
        setIsClosing(false);
        onClose();
      }, 600);
      return;
    }

    selectTimerRef.current = setTimeout(() => {
      setIsClosing(false);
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
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TeleportModal;
