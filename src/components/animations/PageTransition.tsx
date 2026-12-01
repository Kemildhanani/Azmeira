import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { animation } from '../../config/animation.config';

export function PageTransition({ children, routeKey }: { children: React.ReactNode; routeKey: string }) {
  const reduced = useReducedMotion();
  return <AnimatePresence mode="wait"><motion.div key={routeKey} initial={{ opacity: 0, y: reduced ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : -6 }} transition={{ duration: reduced ? 0 : animation.pageTransition, ease: animation.ease }}>{children}</motion.div></AnimatePresence>;
}
