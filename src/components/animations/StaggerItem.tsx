import { motion, type HTMLMotionProps } from 'framer-motion';
import { reveal } from '../../config/animation.config';

export function StaggerItem({ children, ...props }: HTMLMotionProps<'div'>) {
  return <motion.div variants={reveal} {...props}>{children}</motion.div>;
}
