import { useEffect } from 'react';

export function useScrollLock(isLocked, lenisRef) {
  useEffect(() => {
    const lenis = lenisRef?.current;
    if (isLocked) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      lenis?.stop();
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      lenis?.start();
    }

    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      lenis?.start();
    };
  }, [isLocked, lenisRef]);
}
