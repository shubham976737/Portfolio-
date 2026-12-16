import { useEffect } from 'react';
import { gsap } from '../animations/gsapSetup';

export function useGsapContext(effectFn, scopeRef, deps = []) {
  useEffect(() => {
    const scope = scopeRef?.current;
    if (!scope) return undefined;

    const ctx = gsap.context(() => {
      effectFn(scope);
    }, scope);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
