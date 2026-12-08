import { useState, type JSX } from 'react';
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

  const open = () => {
    setIsClosing(false);
    setIsOpen(true);
  };

  const close = () => {
    setIsClosing(true);
    setIsOpen(false);
  };

  return (
    <>
      <div className="unfold-button" onClick={open}>
        Открыть модалку
      </div>

      {isOpen && (
        <div className={`teleport-modal-container ${isClosing ? 'out' : ''}`}>
          <div className="teleport-modal-background" onClick={close}></div>
          <div className="teleport-modal" onClick={close}>
            <button>Полет нормальный</button>
            <button>Полет нормальный</button>
            <button>Полет нормальный</button>
            <button>Полет нормальный</button>
            <button>Полет нормальный</button>
            <button>Полет нормальный</button>
            <button>Полет нормальный</button>
          </div>
        </div>
      )}
    </>
  );
};

export default TeleportModal;
