// import { useCallback, useEffect, useRef } from 'react';
// export const useSound = (soundSrc: string, volume: number) => {
//   const audioRef = useRef<HTMLAudioElement | null>(null);
//   useEffect(() => {
//     audioRef.current = new Audio(soundSrc);
//     audioRef.current.preload = 'auto';
//     return () => {
//       if (audioRef.current) {
//         audioRef.current.pause();
//         audioRef.current = null;
//       }
//     };
//   }, [soundSrc]);
//   const play = useCallback(() => {
//     const audio = audioRef.current;
//     if (audio) {
//       audio.currentTime = 0;
//       audio.volume = volume;
//       audio.play().catch((e) => console.error('Audio play failed:', e));
//     }
//   }, []);
//   return { play };
// };
import { useCallback, useEffect, useRef } from 'react';

export const useSound = (soundSrc: string, volume: number) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(soundSrc);
    audio.preload = 'auto';
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, [soundSrc]);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    audio.volume = volume;
    const promise = audio.play();
    if (promise !== undefined) {
      promise.catch((e: DOMException) => {
        if (e.name === 'AbortError' || e.name === 'NotAllowedError') {
          return; // нормальные ситуации, не ошибки
        }
        console.error('Audio play failed:', e);
      });
    }
  }, [volume]);

  return { play };
};
