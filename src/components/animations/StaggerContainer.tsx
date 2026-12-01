import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import { animation } from '../../config/animation.config';

export function StaggerContainer({ children, ...props }: HTMLMotionProps<'div'>) {
  const reduced = useReducedMotion();
  return <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: reduced ? 0 : animation.stagger } } }} {...props}>{children}</motion.div>;
}
