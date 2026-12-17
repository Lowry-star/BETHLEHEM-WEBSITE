import { useMemo, useState } from 'react';
import { ArrowRight, MapPin, Search } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AREA_OVERVIEWS,
  ASSEMBLIES,
  type AssemblyArea,
  type AssemblyBranch,
} from '../data/churchData';
import { EASE_OUT_EXPO, Reveal } from './MotionPrimitives';
import { PageBanner } from './PageBanner';

interface AssembliesPageProps {
  area: AssemblyArea;
  onSelectArea: (area: AssemblyArea) => void;
  onSelectAssemblyForVisit: (assemblyName: string) => void;
  onNavigateHome: () => void;
}

export function AssembliesPage({
  area,
  onSelectAssemblyForVisit,
  onNavigateHome,
}: AssembliesPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const overview = AREA_OVERVIEWS[area];

  const filteredAssemblies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ASSEMBLIES.filter((branch) => {
      const matchesArea = area === 'All Assemblies' || branch.area === area;
      const matchesQuery =
        !q ||
        branch.name.toLowerCase().includes(q) ||
        branch.address.toLowerCase().includes(q) ||
        branch.digitalAddress.toLowerCase().includes(q) ||
        branch.presidingOfficer.toLowerCase().includes(q);
      return matchesArea && matchesQuery;
    });
  }, [area, searchQuery]);

  return (
    <div>
      <PageBanner
        kicker="Bethlehem District · Ashaiman Area"
        title={overview.title}
        description={overview.summary}
        onNavigateHome={onNavigateHome}
      />

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 space-y-8">
          <Reveal>
            <div className="bg-[#F8FAFC] border border-slate-200 rounded p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold text-[#92680F]">
                  District &amp; Zone Oversight
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0B2545]">{overview.overseer}</p>
              </div>

              <div className="relative w-full sm:w-72">
                <Search
                  className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search assembly, GPS, or zone"
                  aria-label="Search assemblies"
                  className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded text-[#0B2545] placeholder:text-slate-400 focus:outline-none focus:border-[#0B2545]"
                />
              </div>
            </div>
          </Reveal>

          <AnimatePresence mode="popLayout">
            {filteredAssemblies.length === 0 ? (
              <motion.div
                key="empty-assemblies"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                className="bg-[#F8FAFC] border border-slate-200 rounded p-8 text-center"
              >
                <p className="text-sm text-slate-600">
                  No assemblies matched &ldquo;{searchQuery}&rdquo; in {area}.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="assemblies-grid"
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredAssemblies.map((branch: AssemblyBranch, idx: number) => (
                  <motion.article
                    key={branch.id}
                    layout
                    initial={{ opacity: 0, y: 16, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.35, delay: idx * 0.04, ease: EASE_OUT_EXPO }}
                    className="group bg-[#F8FAFC] border border-slate-200 hover:border-[#0B2545]/40 rounded p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                  >
                    <div>
                      <p className="text-xs text-slate-500">
                        <span className="font-semibold text-[#92680F]">{branch.area}</span>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span className="tabular-nums">{branch.digitalAddress}</span>
                      </p>

                      <h2 className="mt-2 text-xl font-semibold text-[#0B2545] group-hover:text-[#172B6B] transition-colors">
                        {branch.name}
                      </h2>

                      <p className="mt-2 text-sm text-slate-600 flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{branch.address}</span>
                      </p>

                      <dl className="mt-4 pt-4 border-t border-slate-200 space-y-1.5 text-xs">
                        <div className="flex justify-between gap-2">
                          <dt className="text-slate-500">Sundays</dt>
                          <dd className="font-semibold text-[#0B2545] tabular-nums text-right">
                            {branch.sundayTime}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-slate-500">Midweek</dt>
                          <dd className="text-slate-700 tabular-nums text-right">{branch.midweekTime}</dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-slate-500">Oversight</dt>
                          <dd className="text-slate-700 text-right">{branch.presidingOfficer}</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-200">
                      <button
                        type="button"
                        onClick={() => onSelectAssemblyForVisit(branch.name)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B2545] hover:text-[#92680F] transition-colors cursor-pointer"
                      >
                        <span>Plan a Visit to This Assembly</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
