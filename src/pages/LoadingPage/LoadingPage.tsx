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

const LoadingPage = (): ReactElement => {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [spinnerFrame, setSpinnerFrame] = useState(0);

  const loadingRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;

    const animate = (): void => {
      const loading = loadingRef.current;
      const success = successRef.current;
      if (!loading || !success) return;

      setIsLoading(false);
      success.style.visibility = 'hidden';

      const anim = loading.animate(
        [{ transform: 'none' }, { transform: 'scale(1, 1.2)' }, { transform: 'none' }],
        { duration: 600, easing: 'cubic-bezier(0,0,0.32,1)' },
      );

      void anim.finished.then(() => success.removeAttribute('style'));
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
        animate();
      });
    };

    void cycle();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!isLoading) return;
    const id = setInterval(() => setSpinnerFrame((f) => f + 1), rand(50, 300));
    return () => clearInterval(id);
  }, [isLoading]);

  return (
    <div className="terminal-root">
      <div className={`terminal ${isLoading ? 'glitch' : ''}`}>
        <div className="scanline" />
        <p className={isLoading ? 'spinner' : 'spinner hidden'}>
          [{SPINNER[spinnerFrame % SPINNER.length]}]
        </p>

        <div ref={loadingRef} className="loading-wrap">
          <Loading progress={progress} isLoading={isLoading} successRef={successRef} />
        </div>

        {isLoading &&
          ['glitch--bottom', 'glitch--top'].map((cls) => (
            <div key={cls} className={`glitch--clone ${cls}`} aria-hidden>
              <Loading progress={progress} isLoading />
            </div>
          ))}
      </div>
    </div>
  );
};

export default LoadingPage;
