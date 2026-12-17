import { ArrowRight, Radio } from 'lucide-react';
import { motion } from 'motion/react';
import { EASE_OUT_EXPO } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onFindAssemblyClick: () => void;
  onListenRadioClick: () => void;
}

export function Hero({ onFindAssemblyClick, onListenRadioClick }: HeroProps) {
  return (
    <section id="top" className="border-b border-slate-200">
      {/* 2026 Theme Banner Image (Clean, Unobstructed Display) */}
      <div className="w-full bg-[#0B2545] overflow-hidden">
        <motion.div
          initial={{ scale: 1.02, opacity: 0.9 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
          className="max-w-[1600px] mx-auto"
        >
          <SafeImage
            src="/assets/aistudio/image_cd92c81b.png"
            alt="The Church of Pentecost 2026 Theme: The Church Unleashed to Transform Society through the Gospel and the Power of the Holy Spirit"
            fallbackTitle="The Church of Pentecost · 2026 Theme"
            className="w-full h-auto block object-contain"
          />
        </motion.div>
      </div>

      {/* Hero Text & Actions Moved Below the Banner as Its Own Section */}
      <div className="bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-12 lg:py-16">
          <div className="max-w-3xl">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              className="font-serif text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.1] tracking-tight text-[#0B2545]"
            >
              Possessing the nations with the transforming life of Christ.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: EASE_OUT_EXPO }}
              className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 max-w-2xl"
            >
              Welcome to The Church of Pentecost, Bethlehem District in the Ashaiman Area—a
              Spirit-filled family across Bethlehem Central, Freetown, Golf City, English, and
              Peniel committed to passionate worship, discipleship, and community impact.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24, ease: EASE_OUT_EXPO }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={onFindAssemblyClick}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0B2545] bg-[#F5C451] hover:bg-[#E5B33E] rounded transition-all duration-150 hover:shadow-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2545]"
              >
                Find a District Assembly
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={onListenRadioClick}
                className="group inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#0B2545] border border-slate-300 hover:border-[#0B2545] hover:bg-[#F8FAFC] rounded transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2545]"
              >
                <Radio
                  className="w-4 h-4 text-[#92680F] transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                Listen to Pent Radio
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Operational Utility Ribbon (4-Column Full-Width Navy Strip) */}
      <div className="bg-[#0B2545] text-white border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6">
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
            {[
              {
                label: 'District Network',
                value: '5 Local Assemblies',
                sub: 'Bethlehem Central, Freetown, Golf City, English & Peniel',
                cls: 'py-5 sm:pr-6',
              },
              {
                label: 'Sunday Worship',
                value: '7:30 AM & 10:00 AM',
                sub: "Twi, English, Youth & Children's Church",
                cls: 'py-5 sm:px-6',
              },
              {
                label: 'Midweek Prayer Clinic',
                value: 'Wednesdays, 6:30 PM',
                sub: 'Bible study, intercession & deliverance',
                cls: 'py-5 sm:px-6',
              },
              {
                label: 'District Headquarters',
                value: 'Bethlehem Central',
                sub: 'Ashaiman Area · Greater Accra, Ghana',
                cls: 'py-5 sm:pl-6',
              },
            ].map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.44, delay: 0.16 + idx * 0.06, ease: EASE_OUT_EXPO }}
                className={`${item.cls} transition-colors duration-200 hover:bg-white/[0.03]`}
              >
                <dt className="text-xs uppercase tracking-widest text-[#F5C451]">{item.label}</dt>
                <dd className="mt-1.5 font-serif text-xl font-semibold tabular-nums">
                  {item.value}
                </dd>
                <dd className="mt-0.5 text-xs text-slate-300">{item.sub}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
