import { useSyncExternalStore } from 'react';

// Mengikuti media query secara langsung (misalnya layar diputar atau dilebarkan)
export default function useMediaQuery(query) {
  return useSyncExternalStore(
    (notify) => {
      const mq = window.matchMedia(query);
      mq.addEventListener('change', notify);
      return () => mq.removeEventListener('change', notify);
    },
    () => window.matchMedia(query).matches,
    () => false
  );
}