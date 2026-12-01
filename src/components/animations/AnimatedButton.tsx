import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import { animation } from '../../config/animation.config';

export function AnimatedButton({ children, ...props }: HTMLMotionProps<'button'>) {
  const reduced = useReducedMotion();
  return <motion.button whileHover={reduced ? undefined : { y: -2, scale: animation.hoverScale }} whileTap={reduced ? undefined : { scale: 0.98 }} transition={animation.spring} {...props}>{children}</motion.button>;
}
