import type { ReactNode } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const SPRING_SNAPPY = { type: 'spring' as const, stiffness: 420, damping: 32, mass: 0.8 };

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#92680F] via-[#F5C451] to-[#92680F] origin-left z-50 pointer-events-none"
    />
  );
}

interface GoldRuleProps {
  className?: string;
  delay?: number;
}

export function GoldRule({ className = '', delay = 0.05 }: GoldRuleProps) {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT_EXPO }}
      aria-hidden="true"
      className={`h-[2px] w-14 bg-[#F5C451] origin-left ${className}`}
    />
  );
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 18,
  x = 0,
  scale = 0.99,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGridProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  immediate?: boolean;
}

export function StaggerGrid({
  children,
  className = '',
  staggerDelay = 0.06,
  immediate = false,
}: StaggerGridProps) {
  return (
    <motion.div
      initial="hidden"
      {...(immediate
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport: { once: true, amount: 0.08 } })}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

export function StaggerItem({ children, className = '' }: StaggerItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16, scale: 0.985 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.44, ease: EASE_OUT_EXPO },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AudioBarsProps {
  active: boolean;
  barClassName?: string;
}

export function AudioBars({ active, barClassName = 'bg-[#F5C451]' }: AudioBarsProps) {
  const bars = [0.55, 0.95, 0.7, 1, 0.6];
  return (
    <span className="inline-flex items-end gap-0.5 h-3.5" aria-hidden="true">
      {bars.map((peak, idx) => (
        <motion.span
          key={idx}
          className={`w-0.5 rounded-full origin-bottom ${barClassName}`}
          animate={
            active
              ? {
                  scaleY: [0.3, peak, 0.35, peak * 0.85, 0.3],
                }
              : { scaleY: 0.3 }
          }
          transition={
            active
              ? {
                  duration: 0.9 + idx * 0.12,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
              : { duration: 0.2 }
          }
          style={{ height: '100%' }}
        />
      ))}
    </span>
  );
}
