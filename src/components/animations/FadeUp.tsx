import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import { animation } from '../../config/animation.config';

export function FadeUp({ children, ...props }: HTMLMotionProps<'div'>) {
  const reduced = useReducedMotion();
  return <motion.div initial={{ opacity: 0, y: reduced ? 0 : 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduced ? 0 : animation.duration.slow, ease: animation.ease }} {...props}>{children}</motion.div>;
}
