import { motion } from 'motion/react';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface PageBannerProps {
  kicker: string;
  title: string;
  description: string;
  breadcrumbCurrent?: string;
  parentBreadcrumb?: {
    label: string;
    onClick: () => void;
  };
  onNavigateHome?: () => void;
}

export function PageBanner({
  kicker,
  title,
  description,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#0B2545] text-white border-b border-white/15">
      {/* Subtle Ambient Light Accent */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#F5C451]/10 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-6 py-12 lg:py-16">
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-white max-w-3xl"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="mt-4 text-base leading-relaxed text-slate-200 max-w-2xl"
        >
          {description}
        </motion.p>
      </div>
    </section>
  );
}
