// import { useEffect, useRef, type ReactElement, type ReactNode } from 'react';
// import { createPortal } from 'react-dom';
// import './teleportModal.scss';

// interface TeleportModalProps {
//   isOpen: boolean;
//   onClose: () => void;
//   title?: string;
//   children: ReactNode;
// }

// const TeleportModal = ({
//   isOpen,
//   onClose,
//   title = 'СИСТЕМА',
//   children,
// }: TeleportModalProps): ReactElement | null => {

//   const onCloseRef = useRef(onClose);
//   useEffect(() => {
//     onCloseRef.current = onClose;
//   }, [onClose]);

//   useEffect(() => {
//     if (!isOpen) return;

//     const onKey = (e: KeyboardEvent) => {
//       if (e.key === 'Escape') onCloseRef.current();
//     };
//     document.addEventListener('keydown', onKey);

//     const prev = document.body.style.overflow;
//     document.body.style.overflow = 'hidden';

//     return () => {
//       document.removeEventListener('keydown', onKey);
//       document.body.style.overflow = prev;
//     };
//   }, [isOpen]);

//   if (!isOpen) return null;
//   if (typeof document === 'undefined') return null;

//   return createPortal(
//     <div
//       className="cybr-modal"
//       role="dialog"
//       aria-modal="true"
//       aria-label={title}
//       onClick={() => onCloseRef.current()}
//     >
//       <div className="cybr-modal__wrap" onClick={(e) => e.stopPropagation()}>
//         <div className="cybr-modal__shadow" aria-hidden />

//         <div className="cybr-modal__window">
//           <div className="cybr-modal__scanline" aria-hidden />

//           <header className="cybr-modal__header">
//             <p className="cybr-modal__title">
//               <span aria-hidden>&lt; </span>
//               {title}
//               <span aria-hidden> &gt;</span>
//             </p>

//             <button
//               type="button"
//               className="cybr-modal__close"
//               onClick={() => onCloseRef.current()}
//               aria-label="Закрыть"
//             >
//               <span aria-hidden>×</span>
//             </button>
//           </header>

//           <div className="cybr-modal__body">{children}</div>
//         </div>
//       </div>
//     </div>,
//     document.body,
//   );
// };

// export default TeleportModal;
