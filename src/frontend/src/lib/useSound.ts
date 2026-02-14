import { useCallback, useRef } from 'react';

export function useSound(audioPath: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const play = useCallback(() => {
    try {
      // Create or reuse audio element
      if (!audioRef.current) {
        audioRef.current = new Audio(audioPath);
      }
      
      // Reset to start if already playing
      audioRef.current.currentTime = 0;
      
      // Play the sound
      audioRef.current.play().catch((error) => {
        console.error('Error playing sound:', error);
      });
    } catch (error) {
      console.error('Error initializing sound:', error);
    }
  }, [audioPath]);

  return play;
}
