import { type JSX, type ReactElement, type RefObject, useEffect, useRef, useState } from 'react';

import teleportSound from '../../assets/sounds/teleport_1.mp3';
import { useSound } from '../../hooks/useSound';
import './loadingPage.scss';

const MAX = 24;
const EMPTY = '.';
const FILLED = '#';
const SPINNER = ['/', '-', '\\', '|'] as const;
const rand = (min: number, max: number): number => Math.floor(Math.random() * max) + min;
const LOADING_DURATION = 4000; // 4 сек загрузка
const ANIMATION_DURATION = 600; // 0.6 сек анимация
const SUCCESS_DURATION = 4000; // 4 сек успешная загрузка → итого 8.6 сек
const LOCATIONS = [
  { id: 'bar', label: 'НОВОГОДНИЙ БАР' },
  { id: 'teleport', label: 'ЛАБОРАТОРИЯ' },
  { id: 'lunch', label: 'ОБЕД+КОНКУРС МЕМОВ' },
  { id: 'birthday', label: 'ДЕНЬ РОЖДЕНИЯ' },
  { id: 'ai-error', label: 'AI-ERROR-DETECTOR' },
  { id: 'price-check', label: 'PRICE-CHECK' },
  { id: 'shlakoblock', label: 'ШЛАКОБЛОКУНЬ' },
  { id: 'meme', label: 'КАКОЙ ТЫ МЕМ?' },
  { id: 'stars', label: 'ПРОГРАММА "ЗВЁЗДЫ СИЯЮТ"' },
  { id: 'netflix', label: 'NETFLIX' },
  { id: 'prev-horoscope', label: 'НОВОГОДНИЙ ГОРОСКОП' },
  { id: 'music', label: 'МУЗЫКАЛЬНАЯ БИТВА' },
  { id: 'relax', label: 'НОВОГОДНИЙ РЕЛАКС' },
  { id: '/', label: 'ГОРОД' },
] as const;
interface LoadingProps {
  location: string;
  progress: number;
  isLoading: boolean;
  successRef?: RefObject<HTMLDivElement | null>;
}
const Loading = ({ location, progress, isLoading, successRef }: LoadingProps): JSX.Element => {
  const safeProgress = Math.max(0, Math.min(progress, MAX));
  return (
    <div className="loading">
      <div className={isLoading ? 'loading_rebooting' : 'loading_rebooting hidden'}>
        <p>&lt; АКТИВАЦИЯ ТЕЛЕПОРТА &gt;</p>
        <p className="text--sm">ADC VERSION 3.0 TELEPORT</p>
        {LOCATIONS.map((el) =>
          location === el.id ? (
            <p key={el.id} className="text--sm">
              ПУНКТ НАЗНАЧЕНИЯ: {el.label}
            </p>
          ) : (
            ''
          ),
        )}
        <p className="text--sm">
          ПРОЦЕСС: <span className="process-amount">{Math.floor((safeProgress / MAX) * 100)}</span>%
        </p>
        <p className="loading-bar">
          ({FILLED.repeat(safeProgress)}
          <span className="loading-bar--unloaded">{EMPTY.repeat(MAX - safeProgress)}</span>)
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
};
interface LoadingPageProps {
  location: string;
  onComplete?: () => void;
}
const LoadingPage = ({ location, onComplete }: LoadingPageProps): ReactElement => {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [spinnerFrame, setSpinnerFrame] = useState(0);
  const loadingRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);
  const { play: teleport } = useSound(teleportSound, 0.25);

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
        { duration: ANIMATION_DURATION, easing: 'cubic-bezier(0,0,0.32,1)' },
      );
      await anim.finished;
      if (cancelled) return;
      success.removeAttribute('style');
      await new Promise<void>((resolve) => setTimeout(resolve, SUCCESS_DURATION));
      if (cancelled) return;
      if (!completedRef.current) {
        completedRef.current = true;
        onComplete?.();
      }
    };
    const cycle = async (): Promise<void> => {
      if (cancelled) return;
      setIsLoading(true);
      teleport();

      setProgress(0);
      const start = performance.now();
      await new Promise<void>((resolve) => {
        const tick = (now: number): void => {
          if (cancelled) return resolve();
          const elapsed = now - start;
          const p = Math.min(MAX, Math.floor((elapsed / LOADING_DURATION) * MAX));
          setProgress(p);
          if (p >= MAX) return resolve();
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
      if (cancelled) return;
      void animate();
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
          <Loading
            location={location}
            progress={progress}
            isLoading={isLoading}
            successRef={successRef}
          />
        </div>
        {isLoading &&
          ['lag--bottom', 'lag--top'].map((cls) => (
            <div key={cls} className={`lag--clone ${cls}`} aria-hidden>
              <Loading location={location} progress={progress} isLoading />
            </div>
          ))}
      </div>
    </div>
  );
};
export default LoadingPage;
