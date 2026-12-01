import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import { animation } from '../../config/animation.config';

export function SlideIn({ children, direction = 'left', ...props }: HTMLMotionProps<'div'> & { direction?: 'left' | 'right' }) {
  const reduced = useReducedMotion();
  const x = reduced ? 0 : direction === 'left' ? -36 : 36;
  return <motion.div initial={{ opacity: 0, x }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : animation.duration.slow, ease: animation.ease }} {...props}>{children}</motion.div>;
}
