import { motion, useReducedMotion, type MotionProps } from 'framer-motion';
import { type ImgHTMLAttributes } from 'react';

type ParallaxImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, keyof MotionProps>;

export function ParallaxImage(props: ParallaxImageProps) {
  const reduced = useReducedMotion();
  return <motion.img {...props} initial={{ scale: 1.08 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 1.35, ease: [0.22, 1, 0.36, 1] }} />;
}
