import { motion } from 'motion/react';
import {
  CHURCH_HISTORY,
  CORE_VALUES,
  LEADERSHIP,
  TENETS_OF_FAITH,
} from '../data/churchData';
import type { AboutSubPage } from '../types/routing';
import { EASE_OUT_EXPO, Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';
import { PageBanner } from './PageBanner';
import { SafeImage } from './SafeImage';

interface AboutPageProps {
  subPage: AboutSubPage;
  onSelectSubPage: (sub: AboutSubPage) => void;
  onNavigateHome: () => void;
}

const ABOUT_PAGES: Record<
  AboutSubPage,
  { label: string; title: string; description: string }
> = {
  'who-we-are': {
    label: 'Who We Are',
    title: 'Possessing the nations from Bethlehem District to the ends of the earth.',
    description:
      'An administrative district under the Ashaiman Area of The Church of Pentecost in Greater Accra, Ghana—rooted in the Word, prayer, and servant leadership.',
  },
  tenets: {
    label: 'Beliefs, Tenets & Principles',
    title: 'The Eleven Tenets of Faith.',
    description:
      'The eleven foundational biblical doctrines upheld across every assembly of The Church of Pentecost worldwide.',
  },
  'core-values': {
    label: 'Core Values',
    title: 'Core Values of The Church of Pentecost.',
    description:
      'Enduring spiritual principles guiding evangelism, holiness, ministry excellence, intensive prayer, and institutional integrity in Bethlehem District.',
  },
  history: {
    label: 'Our History',
    title: 'From 1937 Asamankese to Bethlehem District.',
    description:
      'Tracing God’s faithfulness from Rev. James McKeown’s 1937 missionary arrival in the Gold Coast to our thriving Ashaiman Area assemblies today.',
  },
  leadership: {
    label: 'Meet the Leadership',
    title: 'Bethlehem District Leadership.',
    description:
      'Meet the District Pastor, District Pastor’s Wife, District Secretary, District Financial Secretary, and District Women’s Leader serving Bethlehem District.',
  },
};

export function AboutPage({ subPage, onSelectSubPage, onNavigateHome }: AboutPageProps) {
  const meta = ABOUT_PAGES[subPage];

  if (subPage === 'who-we-are') {
    const aboutLinks: { label: string; sub: AboutSubPage }[] = [
      { label: 'Meet the Leadership', sub: 'leadership' },
      { label: 'Our History', sub: 'history' },
      { label: 'What We Believe', sub: 'tenets' },
      { label: 'Our Values', sub: 'core-values' },
    ];

    return (
      <section className="relative overflow-hidden bg-white py-14 sm:py-20 lg:py-24">
        {/* Decorative Church of Pentecost Blue, White & Gold Ribbon */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, x: 48, y: -12 }}
          animate={{ opacity: 0.95, x: 0, y: 0 }}
          transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
          className="pointer-events-none select-none absolute -top-2 right-0 w-[340px] sm:w-[540px] lg:w-[700px]"
        >
          <svg
            viewBox="0 0 760 280"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto"
          >
            <defs>
              <linearGradient id="cop-ribbon-blue" x1="0%" y1="0%" x2="100%" y2="40%">
                <stop offset="0%" stopColor="#1B3687" />
                <stop offset="55%" stopColor="#0B2545" />
                <stop offset="100%" stopColor="#16337A" />
              </linearGradient>
              <linearGradient id="cop-ribbon-gold" x1="0%" y1="0%" x2="100%" y2="30%">
                <stop offset="0%" stopColor="#FACC15" />
                <stop offset="50%" stopColor="#F5C451" />
                <stop offset="100%" stopColor="#EAB308" />
              </linearGradient>
              <filter id="cop-ribbon-shadow" x="-5%" y="-5%" width="115%" height="125%">
                <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0B2545" floodOpacity="0.14" />
              </filter>
            </defs>

            <g filter="url(#cop-ribbon-shadow)">
              {/* Back Fold Shadow */}
              <path
                d="M465 110 C505 145, 535 120, 565 72 C595 28, 635 30, 760 112 L760 155 C635 80, 600 76, 565 118 C525 166, 488 182, 445 148 Z"
                fill="#071933"
                opacity="0.35"
              />

              {/* Gold Bottom Band */}
              <path
                d="M120 -10 C220 40, 315 170, 425 152 C495 140, 515 48, 578 52 C632 56, 688 118, 765 156 L765 124 C692 88, 635 28, 576 24 C512 20, 488 112, 422 124 C320 142, 232 18, 138 -32 Z"
                fill="url(#cop-ribbon-gold)"
              />

              {/* Crisp White Center Band */}
              <path
                d="M138 -32 C232 18, 320 142, 422 124 C488 112, 512 20, 576 24 C635 28, 692 88, 765 124 L765 84 C694 50, 638 -6, 576 -10 C506 -14, 482 76, 418 88 C324 106, 240 -12, 160 -56 Z"
                fill="#FFFFFF"
              />

              {/* Royal Blue Top Band */}
              <path
                d="M160 -56 C240 -12, 324 106, 418 88 C482 76, 506 -14, 576 -10 C638 -6, 694 50, 765 84 L765 0 L160 0 Z"
                fill="url(#cop-ribbon-blue)"
              />
            </g>
          </svg>
        </motion.div>

        <div className="relative max-w-5xl mx-auto px-6">
          <div className="max-w-4xl pt-6 sm:pt-10">
            <Reveal>
              <p className="text-xl sm:text-2xl font-bold uppercase tracking-wide text-slate-400">
                We Are
              </p>
              <h1 className="mt-1 text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[1.06] text-[#172B6B]">
                The Church
                <br />
                of Pentecost
              </h1>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-7 text-lg sm:text-xl leading-relaxed text-slate-600 max-w-3xl">
                With over 65 years of service, we are a Bible-believing Pentecostal church bringing
                the world to the saving knowledge of Christ; ministering the word of God across
                Bethlehem District and in over 200 nations worldwide.
              </p>
            </Reveal>

            <Reveal delay={0.14} className="mt-7 space-y-5 text-sm sm:text-base leading-[1.85] text-slate-600 max-w-4xl">
              <p>
                <strong>The Church of Pentecost — Bethlehem District</strong> operates within the{' '}
                <strong>Ashaiman Area</strong> in the Greater Accra Region of Ghana. The district
                serves communities across five vibrant local assemblies—
                <strong>Bethlehem Central, Freetown, Golf City, English, and Peniel</strong>—with
                active ministries for evangelism, women, men (PEMEM), youth, and children. Our
                mission includes advancing the Christian faith, holistic discipleship, relieving
                hardship through PENTSOS welfare care, promoting community health, and nurturing
                godly leadership.
              </p>
              <p>
                Bethlehem District is part of a larger global family (<strong>The Church of
                Pentecost</strong>), headquartered in Accra and operating across more than 200
                countries and territories worldwide with millions of members united under{' '}
                <strong>Vision 2028: Unleashing the Whole Church to Possess the Nations</strong>.
              </p>
            </Reveal>
          </div>

          <StaggerGrid
            immediate
            className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
            staggerDelay={0.06}
          >
            {aboutLinks.map((item) => (
              <StaggerItem key={item.sub}>
                <motion.button
                  type="button"
                  whileHover={{ y: -2.5 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onSelectSubPage(item.sub)}
                  className="w-full py-3.5 px-6 rounded-full bg-[#172B6B] hover:bg-[#0B2545] text-white text-sm font-semibold tracking-wide transition-colors duration-150 shadow-xs hover:shadow-md cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2545]"
                >
                  {item.label}
                </motion.button>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    );
  }

  return (
    <div>
      <PageBanner
        kicker="About Us"
        title={meta.title}
        description={meta.description}
        onNavigateHome={onNavigateHome}
      />

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">

          {subPage === 'tenets' && (
            <div>
              <Reveal>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#0B2545] pb-4 border-b border-slate-200">
                  The Eleven Tenets of Faith
                </h2>
              </Reveal>
              <StaggerGrid className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.045}>
                {TENETS_OF_FAITH.map((tenet) => (
                  <StaggerItem key={tenet.number}>
                    <article className="h-full bg-[#F8FAFC] border border-slate-200 hover:border-[#0B2545]/30 rounded p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-xs">
                      <h3 className="text-lg font-semibold text-[#0B2545]">
                        <span className="text-[#92680F] tabular-nums mr-2">{tenet.number}.</span>
                        {tenet.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{tenet.summary}</p>
                    </article>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          )}

          {subPage === 'core-values' && (
            <div className="max-w-4xl">
              <Reveal>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#0B2545] pb-4 border-b border-slate-200">
                  Core Values of The Church of Pentecost
                </h2>
              </Reveal>
              <StaggerGrid staggerDelay={0.07}>
                <ul className="divide-y divide-slate-200 border-b border-slate-200">
                  {CORE_VALUES.map((val, idx) => (
                    <StaggerItem key={val}>
                      <li className="py-6 text-base leading-relaxed text-slate-700 flex gap-4">
                        <span className="text-xl font-bold text-[#92680F] tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span>{val}</span>
                      </li>
                    </StaggerItem>
                  ))}
                </ul>
              </StaggerGrid>
            </div>
          )}

          {subPage === 'history' && (
            <div className="max-w-4xl">
              <Reveal>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#0B2545] pb-4 border-b border-slate-200">
                  Historical Milestones
                </h2>
              </Reveal>
              <StaggerGrid className="divide-y divide-slate-200 border-b border-slate-200" staggerDelay={0.08}>
                {CHURCH_HISTORY.map((item) => (
                  <StaggerItem key={item.year}>
                    <div className="py-6 flex flex-col sm:flex-row gap-2 sm:gap-8">
                      <span className="text-xl font-bold text-[#92680F] tabular-nums shrink-0 sm:w-36">
                        {item.year}
                      </span>
                      <div>
                        <h3 className="text-xl font-semibold text-[#0B2545]">{item.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          )}

          {subPage === 'leadership' && (
            <div>
              <Reveal>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#0B2545] pb-4 border-b border-slate-200">
                  Bethlehem District Leadership
                </h2>
              </Reveal>
              <StaggerGrid immediate className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" staggerDelay={0.07}>
                {LEADERSHIP.map((leader) => (
                  <StaggerItem key={leader.id}>
                    <article className="group flex flex-col transition-all duration-300 hover:-translate-y-1">
                      <figure className="rounded overflow-hidden border border-slate-200 shadow-2xs group-hover:shadow-md transition-shadow duration-300">
                        <div className="aspect-square overflow-hidden bg-slate-100">
                          <SafeImage
                            src={leader.portrait}
                            alt={`${leader.name}, ${leader.role}`}
                            fallbackTitle={leader.name}
                            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                        </div>
                        <figcaption className="px-4 py-3.5 bg-[#F8FAFC] border-t border-slate-200">
                          <h3 className="text-lg font-semibold text-[#0B2545] group-hover:text-[#172B6B] transition-colors">
                            {leader.name}
                          </h3>
                          <p className="text-xs uppercase tracking-wider text-[#92680F] font-semibold mt-0.5">
                            {leader.role}
                          </p>
                        </figcaption>
                      </figure>
                    </article>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
