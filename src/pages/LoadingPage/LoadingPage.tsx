import { useEffect, useRef, useState, type ReactElement, type RefObject } from 'react';
import './loadingPage.scss';

const MAX = 24;
const EMPTY = '.';
const FILLED = '#';
const SPINNER = ['/', '-', '\\', '|'] as const;

const rand = (min: number, max: number): number => Math.floor(Math.random() * max) + min;

interface LoadingProps {
  progress: number;
  isLoading: boolean;
  successRef?: RefObject<HTMLDivElement | null>;
}

const Loading = ({ progress, isLoading, successRef }: LoadingProps): ReactElement => (
  <div className="loading">
    <div className={isLoading ? 'loading_rebooting' : 'loading_rebooting hidden'}>
      <p>&lt; АКТИВАЦИЯ ТЕЛЕПОРТА &gt;</p>
      <p className="text--sm">ADC VERSION 3.0 TP</p>
      <p className="text--sm">
        ПРОЦЕСС: <span className="process-amount">{Math.floor((progress / MAX) * 100)}</span>%
      </p>
      <p className="loading-bar">
        ({FILLED.repeat(progress)}
        <span className="loading-bar--unloaded">{EMPTY.repeat(MAX - progress)}</span>)
      </p>
    </div>
    <div
      ref={successRef}
      className={isLoading ? 'loading_reboot_success hidden' : 'loading_reboot_success'}
    >
      <p>ТЕЛЕПОРТАЦИЯ ПРОШЛА УСПЕШНО!</p>
    </div>
  </div>
);

interface LoadingPageProps {
  onComplete?: () => void;
}

// const LoadingPage = ({ onComplete }: LoadingPageProps): ReactElement => {
//   const [progress, setProgress] = useState(0);
//   const [isLoading, setIsLoading] = useState(true);
//   const [spinnerFrame, setSpinnerFrame] = useState(0);

//   const loadingRef = useRef<HTMLDivElement>(null);
//   const successRef = useRef<HTMLDivElement>(null);
//   const completedRef = useRef(false);

//   useEffect(() => {
//     let cancelled = false;

//     const animate = (): void => {
//       const loading = loadingRef.current;
//       const success = successRef.current;
//       if (!loading || !success) return;

//       setIsLoading(false);
//       success.style.visibility = 'hidden';

//       const anim = loading.animate(
//         [{ transform: 'none' }, { transform: 'scale(1, 1.2)' }, { transform: 'none' }],
//         { duration: 600, easing: 'cubic-bezier(0,0,0.32,1)' },
//       );

//       void anim.finished.then(() => success.removeAttribute('style'));
//     };

//     const cycle = async (): Promise<void> => {
//       if (cancelled) return;

//       setIsLoading(true);
//       setProgress(0);

//       await new Promise<void>((resolve) => {
//         let p = 0;
//         const id = setInterval(
//           () => {
//             if (cancelled) return clearInterval(id);
//             setProgress(++p);
//             if (p >= MAX) {
//               clearInterval(id);
//               resolve();
//             }
//           },
//           rand(50, 300),
//         );
//       });

//       if (cancelled) return;

//       requestAnimationFrame(() => {
//         if (cancelled) return;
//         animate();
//       });
//     };

//     void cycle();

//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   useEffect(() => {
//     if (!isLoading) return;
//     const id = setInterval(() => setSpinnerFrame((f) => f + 1), rand(50, 300));
//     return () => clearInterval(id);
//   }, [isLoading]);

//   return (
//     <div className="terminal-root">
//       <div className={`terminal ${isLoading ? 'lag' : ''}`}>
//         <div className="scanline" />
//         <p className={isLoading ? 'spinner' : 'spinner hidden'}>
//           [{SPINNER[spinnerFrame % SPINNER.length]}]
//         </p>

//         <div ref={loadingRef} className="loading-wrap">
//           <Loading progress={progress} isLoading={isLoading} successRef={successRef} />
//         </div>

//         {isLoading &&
//           ['lag--bottom', 'lag--top'].map((cls) => (
//             <div key={cls} className={`lag--clone ${cls}`} aria-hidden>
//               <Loading progress={progress} isLoading />
//             </div>
//           ))}
//       </div>
//     </div>
//   );
// };

const LoadingPage = ({ onComplete }: LoadingPageProps): ReactElement => {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [spinnerFrame, setSpinnerFrame] = useState(0);

  const loadingRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    let cancelled = false;

    const animate = async (): Promise<void> => {
      const loading = loadingRef.current;
      const success = successRef.current;
      if (!loading || !success) return;

      setIsLoading(false);
      success.style.visibility = 'hidden';

      const anim = loading.animate(
        [{ transform: 'none' }, { transform: 'scale(1, 1.2)' }, { transform: 'none' }],
        { duration: 600, easing: 'cubic-bezier(0,0,0.32,1)' },
      );

      await anim.finished;
      if (cancelled) return;

      success.removeAttribute('style');

      // даём сообщению успеха повисеть 1.2с
      await new Promise<void>((resolve) => setTimeout(resolve, 1200));
      if (cancelled) return;

      if (!completedRef.current) {
        completedRef.current = true;
        onComplete?.(); // ← переход на /bar/:location
      }
    };

    const cycle = async (): Promise<void> => {
      if (cancelled) return;

      setIsLoading(true);
      setProgress(0);

      await new Promise<void>((resolve) => {
        let p = 0;
        const id = setInterval(
          () => {
            if (cancelled) return clearInterval(id);
            setProgress(++p);
            if (p >= MAX) {
              clearInterval(id);
              resolve();
            }
          },
          rand(50, 300),
        );
      });

      if (cancelled) return;

      requestAnimationFrame(() => {
        if (cancelled) return;
        void animate();
      });
    };

    void cycle();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!isLoading) return;
    const id = setInterval(() => setSpinnerFrame((f) => f + 1), rand(50, 300));
    return () => clearInterval(id);
  }, [isLoading]);

  return (
    <div className="terminal-root">
      <div className={`terminal ${isLoading ? 'lag' : ''}`}>
        <div className="scanline" />
        <p className={isLoading ? 'spinner' : 'spinner hidden'}>
          [{SPINNER[spinnerFrame % SPINNER.length]}]
        </p>

        <div ref={loadingRef} className="loading-wrap">
          <Loading progress={progress} isLoading={isLoading} successRef={successRef} />
        </div>

        {isLoading &&
          ['lag--bottom', 'lag--top'].map((cls) => (
            <div key={cls} className={`lag--clone ${cls}`} aria-hidden>
              <Loading progress={progress} isLoading />
            </div>
          ))}
      </div>
    </div>
  );
};

export default LoadingPage;
