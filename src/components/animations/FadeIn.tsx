import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import { animation } from '../../config/animation.config';

export function FadeIn({ children, ...props }: HTMLMotionProps<'div'>) {
  const reduced = useReducedMotion();
  return <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: reduced ? 0 : animation.duration.base, ease: animation.ease }} {...props}>{children}</motion.div>;
}
