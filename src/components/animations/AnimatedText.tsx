import { motion, useReducedMotion } from 'framer-motion';
import { animation } from '../../config/animation.config';

export function AnimatedText({ text, className }: { text: string; className?: string }) {
  const reduced = useReducedMotion();
  return <span className={className} aria-label={text}>{text.split(' ').map((word, index) => <motion.span className="animated-word" aria-hidden="true" key={`${word}-${index}`} initial={{ opacity: 0, y: reduced ? 0 : 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : animation.duration.slow, delay: reduced ? 0 : index * animation.stagger, ease: animation.ease }}>{word}&nbsp;</motion.span>)}</span>;
}
