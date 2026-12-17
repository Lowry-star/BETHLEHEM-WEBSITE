import { ArrowRight, CheckCircle2, Mail, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { MINISTRIES } from '../data/churchData';
import type { MinistrySubPage } from '../types/routing';
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';
import { PageBanner } from './PageBanner';
import { SafeImage } from './SafeImage';

interface MinistriesPageProps {
  subPage: MinistrySubPage;
  onSelectMinistry: (id: MinistrySubPage) => void;
  onInquireMinistry: (ministryName: string) => void;
  onNavigateHome: () => void;
}

export function MinistriesPage({
  subPage,
  onInquireMinistry,
  onNavigateHome,
}: MinistriesPageProps) {
  const ministry = MINISTRIES.find((m) => m.id === subPage) ?? MINISTRIES[0];

  return (
    <div>
      <PageBanner
        kicker={`Ministry Arm ${ministry.number}`}
        title={ministry.name}
        description={ministry.description}
        onNavigateHome={onNavigateHome}
      />

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6 space-y-10">
          {ministry.image && (
            <Reveal>
              <figure>
                <div className="group aspect-[16/8] overflow-hidden rounded-t border border-slate-200 bg-slate-100">
                  <SafeImage
                    src={ministry.image}
                    alt={ministry.imageAlt || ministry.name}
                    fallbackTitle={ministry.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="px-5 py-3.5 bg-[#F8FAFC] border-x border-b border-slate-200 rounded-b flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <span className="text-base font-semibold text-[#0B2545]">
                    {ministry.leader}
                  </span>
                  <span className="text-xs uppercase tracking-wider font-semibold text-[#92680F]">
                    {ministry.leaderRole}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-7 space-y-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#0B2545]">
                  Mandate &amp; Ministry Activities
                </h2>
                <p className="mt-4 text-base leading-[1.75] text-slate-600 max-w-prose">
                  {ministry.description}
                </p>
              </div>

              <div className="pt-6 border-t border-slate-200 space-y-2 text-sm text-slate-600">
                <p>
                  <span className="font-semibold text-[#0B2545]">District Oversight:</span>{' '}
                  {ministry.leader}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  <span>{ministry.schedule}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  <a href={`mailto:${ministry.email}`} className="text-[#0B2545] hover:underline">
                    {ministry.email}
                  </a>
                </p>
              </div>

              <div>
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onInquireMinistry(ministry.name)}
                  className="group inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#13315C] rounded transition-all duration-150 hover:shadow-md whitespace-nowrap cursor-pointer"
                >
                  <span>Connect With {ministry.name}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </motion.button>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5 bg-[#F8FAFC] border border-slate-200 rounded p-6 sm:p-8">
              <h3 className="text-xs uppercase tracking-widest font-semibold text-[#0B2545]">
                Key Programmes &amp; Focus Areas
              </h3>
              <StaggerGrid staggerDelay={0.07}>
                <ul className="mt-4 space-y-3">
                  {ministry.pillars.map((pillar) => (
                    <StaggerItem key={pillar}>
                      <li className="flex items-start gap-3 text-sm text-slate-700 transition-transform duration-150 hover:translate-x-1">
                        <CheckCircle2
                          className="w-4 h-4 text-[#92680F] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{pillar}</span>
                      </li>
                    </StaggerItem>
                  ))}
                </ul>
              </StaggerGrid>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
