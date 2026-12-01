import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import { animation } from '../../config/animation.config';

export function ImageReveal({ children, className, ...props }: HTMLMotionProps<'div'>) {
  const reduced = useReducedMotion();
  return <motion.div className={`image-reveal ${className || ''}`} initial={{ opacity: 0, scale: reduced ? 1 : 1.035 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduced ? 0 : 0.85, ease: animation.ease }} {...props}>{children}</motion.div>;
}
