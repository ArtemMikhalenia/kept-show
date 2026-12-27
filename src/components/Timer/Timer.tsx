import { useEffect, useRef, useState } from 'react';
import type { JSX } from 'react/jsx-runtime';

import { motion } from 'motion/react';

import './timer.scss';

interface CountdownTimerProps {
  duration?: number;
  tickSound?: string;
  endSound?: string;
  onComplete?: () => void;
}

const CountdownTimer = ({
  duration = 60,
  tickSound,
  endSound,
}: CountdownTimerProps): JSX.Element => {
  const [secondsLeft, setSecondsLeft] = useState(duration);
  const [status, setStatus] = useState<'idle' | 'running' | 'paused' | 'done'>('idle');

  const intervalRef = useRef<number | null>(null);
  const startedAtRef = useRef<number>(0);
  const elapsedBeforePauseRef = useRef<number>(0);
  const lastLeftRef = useRef<number>(duration);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const playSound = (src?: string) => {
    if (!src) return;
    try {
      const audio = audioRef.current ?? new Audio();
      audio.src = src;
      audio.currentTime = 0;
      audio.volume = 0.6;
      audioRef.current = audio;
      audio.play().catch(() => {});
    } catch {
      // ignore
    }
  };

  const clearTimer = () => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => clearTimer, []);

  const start = () => {
    if (status === 'running') return;

    if (status === 'done') {
      setSecondsLeft(duration);
      elapsedBeforePauseRef.current = 0;
      lastLeftRef.current = duration;
    }

    startedAtRef.current = Date.now();
    setStatus('running');

    clearTimer();
    intervalRef.current = window.setInterval(() => {
      const elapsedNow =
        elapsedBeforePauseRef.current + Math.floor((Date.now() - startedAtRef.current) / 1000);
      const left = Math.max(duration - elapsedNow, 0);

      if (left !== lastLeftRef.current) {
        lastLeftRef.current = left;
        if (left > 0) playSound(tickSound);
      }

      setSecondsLeft(left);

      if (left <= 0) {
        clearTimer();
        setStatus('done');
        playSound(endSound);
      }
    }, 200);
  };

  const pause = () => {
    if (status !== 'running') return;

    clearTimer();
    elapsedBeforePauseRef.current += Math.floor((Date.now() - startedAtRef.current) / 1000);
    setStatus('paused');
  };

  const reset = () => {
    clearTimer();
    elapsedBeforePauseRef.current = 0;
    lastLeftRef.current = duration;
    setSecondsLeft(duration);
    setStatus('idle');
  };

  const handleClick = () => {
    if (status === 'idle' || status === 'paused') {
      start();
    } else if (status === 'running') {
      pause();
    } else if (status === 'done') {
      reset();
      start();
    }
  };

  const progress = status === 'idle' ? 0 : 1 - secondsLeft / duration;
  const angle = Math.round(progress * 360);

  return (
    <motion.div
      className="countdown"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      initial={{ opacity: 0, scale: 0, y: '100%' }}
      animate={{ opacity: 1, scale: 1, y: 0, transition: { delay: 2, duration: 1 } }}
    >
      <div
        className={`countdown__ring countdown__ring--${status}`}
        style={{ '--angle': `${angle}deg` } as React.CSSProperties}
      >
        <span className="countdown__value">{secondsLeft}</span>
        <span className="countdown__unit">сек</span>
      </div>
    </motion.div>
  );
};

export default CountdownTimer;
