import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { animation } from '../../config/animation.config';

export function BrandLoader() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(() => !sessionStorage.getItem('azmeira-loader-seen'));
  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => { sessionStorage.setItem('azmeira-loader-seen', 'true'); setVisible(false); }, reduced ? 0 : 950);
    return () => window.clearTimeout(timer);
  }, [reduced, visible]);
  return <AnimatePresence>{visible && <motion.div className="brand-loader" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: animation.duration.base }}><motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}><img src="/images/brand/azmeira-logo.png" alt="Azmeira"/><span>Elegance in every detail</span></motion.div></motion.div>}</AnimatePresence>;
}
