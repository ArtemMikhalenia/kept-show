import { useState, type JSX } from 'react';
import { IoCloseOutline } from 'react-icons/io5';
import './teleportModal.scss';

// interface TeleportModalProps {
//   isOpen: boolean;
//   onClose: () => void;
//   title?: string;
//   children: ReactNode;
// }

const TeleportModal = (): JSX.Element => {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const openModal = () => {
    setIsClosing(false);
    setIsOpen(true);
  };

  const closeModal = () => {
    if (isClosing) return;
    setIsClosing(true);
    setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
    }, 1000);
  };

  return (
    <>
      <div className="unfold-button" onClick={openModal}>
        Открыть модалку
      </div>

      {isOpen && (
        <div className={`teleport-modal-container ${isClosing ? 'out' : ''}`}>
          <div
            className={`teleport-modal-background ${isClosing ? 'out' : ''}`}
            onClick={closeModal}
          ></div>
          <div className={`teleport-modal ${isClosing ? 'out' : ''}`}>
            <div className="teleport-modal-header">
              <h2 className="teleport-modal-header-text">Выбрать пункт назначения</h2>
              <button className="teleport-modal-close-btn" onClick={closeModal}>
                <IoCloseOutline size={'24px'} color={'#2a2d3a'} />
              </button>
            </div>
            <div className="teleport-modal-content">
              <button>Полет нормальный</button>
              <button>Полет нормальный</button>
              <button>Полет нормальный</button>
              <button>Полет нормальный</button>
              <button>Полет нормальный</button>
              <button>Полет нормальный</button>
              <button>Полет нормальный</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TeleportModal;
