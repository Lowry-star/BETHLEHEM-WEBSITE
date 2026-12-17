import { ArrowRight, BookOpen, Calendar, MapPin, Pause, Play, Radio, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { ASSEMBLIES, CHURCH_MEDIA, MINISTRIES, SERMONS, UPCOMING_EVENTS } from '../data/churchData';
import type { PageId } from '../types/routing';
import { Hero } from './Hero';
import { AudioBars, EASE_OUT_EXPO, Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

interface HomePageProps {
  onNavigatePage: (page: PageId, subHash?: string) => void;
  radioPlaying: boolean;
  onToggleRadio: () => void;
}

export function HomePage({
  onNavigatePage,
  radioPlaying,
  onToggleRadio,
}: HomePageProps) {
  const featuredSermon = SERMONS[0];
  const featuredAssemblies = ASSEMBLIES.slice(0, 3);
  const featuredEvents = UPCOMING_EVENTS.slice(0, 2);

  return (
    <div>
      <Hero
        onFindAssemblyClick={() => onNavigatePage('assemblies')}
        onListenRadioClick={() => onNavigatePage('media', 'radio')}
      />

      {/* Quick Multi-Page Overview: Ministries & Vision */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-6">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B2545]">
                A Bible-believing Pentecostal family transforming Ashaiman Area &amp; beyond.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 max-w-prose">
                Aligned with The Church of Pentecost&rsquo;s Vision 2028 agenda—<em>Possessing the
                Nations</em>—our district nurtures Spirit-filled disciples who bring Christ&rsquo;s
                holiness, compassion, and integrity into homes, schools, markets, and workplaces
                across Greater Accra.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onNavigatePage('about', 'who-we-are')}
                  className="group inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#13315C] rounded transition-all duration-150 hover:shadow-md cursor-pointer"
                >
                  <span>About Our Beliefs &amp; 11 Tenets</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </motion.button>
                <button
                  type="button"
                  onClick={() => onNavigatePage('about', 'leadership')}
                  className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-[#0B2545] border-b border-[#0B2545] hover:text-[#92680F] hover:border-[#92680F] transition-colors cursor-pointer"
                >
                  Leadership &amp; Presbytery
                </button>
              </div>
            </Reveal>

            <StaggerGrid className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <StaggerItem>
                <article className="group bg-[#F8FAFC] border border-slate-200 hover:border-[#0B2545]/30 rounded overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                    <SafeImage
                      src={CHURCH_MEDIA.youthPensaFellowship}
                      alt="Youth and PENSA students studying Scripture together"
                      fallbackTitle="Youth & PENSA Ministry"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="px-5 py-3 bg-white border-b border-slate-200">
                    <p className="text-sm font-semibold text-[#0B2545]">
                      District Youth &amp; PENSA Committee
                    </p>
                    <p className="text-[11px] uppercase tracking-wider font-semibold text-[#92680F]">
                      Youth &amp; Ministry Leadership
                    </p>
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-xl font-semibold text-[#0B2545]">
                      District Ministries
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      Evangelism, Women&rsquo;s, PEMEM Men&rsquo;s, Youth &amp; PENSA, Children&rsquo;s, and Media Ministry.
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigatePage('ministries')}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0B2545] hover:text-[#92680F] cursor-pointer"
                    >
                      <span>Explore Ministries ({MINISTRIES.length})</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </StaggerItem>

              <StaggerItem>
                <article className="group bg-[#F8FAFC] border border-slate-200 hover:border-[#0B2545]/30 rounded overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                    <SafeImage
                      src={CHURCH_MEDIA.ministryFellowship}
                      alt="Congregation sharing community hospitality and outreach"
                      fallbackTitle="District Assemblies"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="px-5 py-3 bg-white border-b border-slate-200">
                    <p className="text-sm font-semibold text-[#0B2545]">
                      Bethlehem District Presbytery
                    </p>
                    <p className="text-[11px] uppercase tracking-wider font-semibold text-[#92680F]">
                      District Minister &amp; Presiding Elders
                    </p>
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-xl font-semibold text-[#0B2545]">
                      Local Assemblies
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      Worship with us across Bethlehem Central, Freetown, Golf City, English, and Peniel assemblies.
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigatePage('assemblies')}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0B2545] hover:text-[#92680F] cursor-pointer"
                    >
                      <span>Open Assembly Locator</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </StaggerItem>
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* Featured Assemblies & Pent Radio Strip */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 space-y-12">
          {/* Pent Radio Live Highlight */}
          <Reveal>
            <div className="bg-[#0B2545] text-white rounded p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
              <div className="flex items-start sm:items-center gap-4">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                  onClick={onToggleRadio}
                  aria-label={radioPlaying ? 'Pause Pent Radio' : 'Play Pent Radio'}
                  className="w-12 h-12 rounded-full bg-[#F5C451] hover:bg-[#E5B33E] text-[#0B2545] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  {radioPlaying ? (
                    <Pause className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Play className="w-5 h-5 ml-0.5" aria-hidden="true" />
                  )}
                </motion.button>
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#F5C451] font-semibold flex items-center gap-2">
                    <Radio className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Pent Radio · Latest Word &amp; Songs</span>
                    <AudioBars active={radioPlaying} />
                  </p>
                  <h3 className="mt-1 font-serif text-xl sm:text-2xl font-semibold">
                    {featuredSermon.title} — {featuredSermon.speaker}
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onNavigatePage('media', 'sermons')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-white/10 hover:bg-white/20 text-white rounded transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#F5C451]" aria-hidden="true" />
                  <span>Open Media Hub</span>
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onNavigatePage('media', 'songs')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold border border-white/25 hover:bg-white/10 text-white rounded transition-colors cursor-pointer"
                >
                  <span>Pentecost Songs</span>
                </motion.button>
              </div>
            </div>
          </Reveal>

          {/* 3 Featured District Assemblies */}
          <div>
            <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B2545]">
                  Featured Local Assemblies
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigatePage('assemblies')}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2545] hover:text-[#92680F] transition-colors cursor-pointer"
              >
                <span>View All District Assemblies</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </Reveal>

            <StaggerGrid className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredAssemblies.map((branch) => (
                <StaggerItem key={branch.id}>
                  <article className="h-full bg-white border border-slate-200 hover:border-[#0B2545]/35 rounded p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-sm">
                    <div>
                      <p className="text-xs font-semibold text-[#92680F]">
                        {branch.area} <span aria-hidden="true">·</span> {branch.digitalAddress}
                      </p>
                      <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#0B2545]">
                        {branch.name}
                      </h3>
                      <p className="mt-2 text-xs text-slate-600 flex items-start gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{branch.address}</span>
                      </p>
                    </div>
                    <p className="mt-4 pt-3 border-t border-slate-100 text-xs font-medium text-[#0B2545] tabular-nums">
                      Sundays: {branch.sundayTime}
                    </p>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* Upcoming Events & Connect CTA */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <Reveal className="lg:col-span-7">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#92680F]" aria-hidden="true" />
                <h2 className="font-serif text-2xl font-semibold text-[#0B2545]">
                  Upcoming District &amp; Area Gatherings
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigatePage('events')}
                className="text-xs font-semibold text-[#0B2545] hover:text-[#92680F] cursor-pointer"
              >
                Full Calendar
              </button>
            </div>
            <div className="divide-y divide-slate-200">
              {featuredEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="py-5 px-2 -mx-2 rounded flex items-start gap-5 group transition-colors duration-200 hover:bg-[#F8FAFC]"
                >
                  <div className="text-center shrink-0 w-14 tabular-nums transition-transform duration-200 group-hover:scale-105">
                    <span className="block text-[11px] font-semibold uppercase text-[#92680F]">
                      {ev.month}
                    </span>
                    <span className="font-serif text-2xl font-bold text-[#0B2545]">{ev.day}</span>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">
                      {ev.category} · {ev.time}
                    </p>
                    <h3 className="mt-0.5 font-serif text-lg font-semibold text-[#0B2545] group-hover:text-[#92680F] transition-colors">
                      {ev.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{ev.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 bg-[#F8FAFC] border border-slate-200 rounded p-6 sm:p-8">
            <Users className="w-6 h-6 text-[#92680F]" aria-hidden="true" />
            <h2 className="mt-3 font-serif text-2xl font-semibold text-[#0B2545]">
              Visiting This Sunday or Need Prayer?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Let our stewards know which assembly in Bethlehem District you are visiting, submit a
              confidential prayer intention, or support local missions with your Tithes &amp; Offerings.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <motion.button
                type="button"
                whileHover={{ y: -1.5 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onNavigatePage('connect', 'visit')}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-[#0B2545] hover:bg-[#13315C] rounded transition-all duration-150 hover:shadow-sm cursor-pointer"
              >
                Plan a Visit
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -1.5 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onNavigatePage('connect', 'prayer')}
                className="px-4 py-2.5 text-xs font-semibold text-[#0B2545] border border-slate-300 hover:border-[#0B2545] bg-white rounded transition-colors cursor-pointer"
              >
                Prayer Request
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -1.5 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onNavigatePage('connect', 'give')}
                className="px-4 py-2.5 text-xs font-semibold text-[#0B2545] border border-slate-300 hover:border-[#0B2545] bg-white rounded transition-colors cursor-pointer"
              >
                Tithes &amp; Offering
              </motion.button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
