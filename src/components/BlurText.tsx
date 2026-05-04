import { useEffect, useRef, useState } from 'react';
import { motion, useInView, Variants } from 'motion/react';

interface BlurTextProps {
  text: string;
  delay?: number;
  direction?: 'top' | 'bottom';
  className?: string;
  animateBy?: 'words' | 'letters';
}

export default function BlurText({
  text,
  delay = 100,
  direction = 'bottom',
  className = '',
  animateBy = 'words'
}: BlurTextProps) {
  const elements = animateBy === 'words' ? text.split(' ') : text.split('');
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const itemVariants: Variants = {
    hidden: {
      filter: 'blur(10px)',
      opacity: 0,
      y: direction === 'bottom' ? 50 : -50,
    },
    visible: (i: number) => ({
      filter: ['blur(10px)', 'blur(5px)', 'blur(0px)'],
      opacity: [0, 0.5, 1],
      y: [direction === 'bottom' ? 50 : -50, -5, 0],
      transition: {
        duration: 0.35,
        delay: (delay / 1000) + (i * 0.1),
        ease: 'easeOut',
      },
    }),
  };

  return (
    <div ref={containerRef} className={`${className} flex flex-wrap gap-x-[0.3em]`}>
      {elements.map((element, i) => (
        <motion.span
          key={i}
          custom={i}
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="inline-block"
        >
          {element === ' ' ? '\u00A0' : element}
        </motion.span>
      ))}
    </div>
  );
}
