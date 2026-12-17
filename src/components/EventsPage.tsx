import { useEffect, useState } from 'react';
import { CalendarPlus, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { UPCOMING_EVENTS, type EventCategory } from '../data/churchData';
import { downloadEventIcs } from '../utils/calendar';
import { EASE_OUT_EXPO, StaggerGrid, StaggerItem } from './MotionPrimitives';
import { PageBanner } from './PageBanner';

const RSVP_STORAGE_KEY = 'cop_bethlehem_rsvp_events';

const EVENT_PAGE_META: Record<
  EventCategory,
  { label: string; title: string; description: string }
> = {
  All: {
    label: 'All Upcoming Events',
    title: 'Upcoming District & Ashaiman Area Gatherings.',
    description:
      'Browse prayer clinics, watchnight services, PENTSOS medical outreaches, and conventions across Bethlehem District.',
  },
  Conferences: {
    label: 'Conventions & Summits',
    title: 'Easter Conventions & Youth Summits.',
    description:
      'Ashaiman Area conventions, PENSA youth clinics, and officer equipping sessions across Bethlehem District.',
  },
  Worship: {
    label: 'Worship & Prayer Clinics',
    title: 'Prayer Clinics & Revival Nights.',
    description:
      'District half-night intercession services, 31st December watchnights, and Wednesday Spirit-led Word & prayer gatherings.',
  },
  Outreach: {
    label: 'Community Outreach & PENTSOS',
    title: 'Community Compassion & Evangelism.',
    description:
      'PENTSOS health screenings, market evangelism, and support for widows and families across Bethlehem District.',
  },
};

interface EventsPageProps {
  category: EventCategory;
  onSelectCategory: (cat: EventCategory) => void;
  onNavigateHome: () => void;
}

export function EventsPage({
  category,
  onNavigateHome,
}: EventsPageProps) {
  const [rsvpedIds, setRsvpedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(RSVP_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(rsvpedIds));
    } catch {
      // Ignore storage errors
    }
  }, [rsvpedIds]);

  const toggleRsvp = (id: string) => {
    setRsvpedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const meta = EVENT_PAGE_META[category];
  const visibleEvents = UPCOMING_EVENTS.filter(
    (ev) => category === 'All' || ev.category === category
  );

  return (
    <div>
      <PageBanner
        kicker="Events & Calendar"
        title={meta.title}
        description={meta.description}
        onNavigateHome={onNavigateHome}
      />

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <StaggerGrid immediate className="divide-y divide-slate-200 border-y border-slate-200" staggerDelay={0.07}>
            {visibleEvents.map((event) => {
              const isRegistered = rsvpedIds.includes(event.id);
              return (
                <StaggerItem key={event.id}>
                  <article className="py-7 px-3 -mx-3 rounded space-y-4 transition-colors duration-200 hover:bg-[#F8FAFC]/80">
                    <div className="flex flex-wrap items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-3 tabular-nums">
                        <span className="text-xs uppercase tracking-widest text-[#92680F] font-semibold">
                          {event.month} {event.day}, {event.year}
                        </span>
                        <span className="text-xs text-slate-500">
                          {event.category} · {event.time}
                        </span>
                      </div>
                      <span className="text-xs font-medium text-slate-600">{event.location}</span>
                    </div>

                    <h2 className="text-2xl font-semibold text-[#0B2545]">{event.title}</h2>

                    <p className="text-sm leading-relaxed text-slate-600 max-w-prose">
                      {event.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <motion.button
                        type="button"
                        whileHover={{ y: -1.5 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => toggleRsvp(event.id)}
                        aria-pressed={isRegistered}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded transition-all duration-150 cursor-pointer whitespace-nowrap ${
                          isRegistered
                            ? 'bg-[#0B2545] text-white shadow-xs'
                            : 'bg-white text-[#0B2545] border border-slate-300 hover:border-[#0B2545]'
                        }`}
                      >
                        {isRegistered && (
                          <motion.span
                            initial={{ scale: 0.4, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                          >
                            <Check className="w-3.5 h-3.5 text-[#F5C451]" aria-hidden="true" />
                          </motion.span>
                        )}
                        <span>{isRegistered ? 'RSVP Confirmed' : 'RSVP to Attend'}</span>
                      </motion.button>

                      <motion.button
                        type="button"
                        whileHover={{ y: -1.5 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => downloadEventIcs(event)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-600 hover:text-[#0B2545] bg-white border border-transparent hover:border-slate-300 rounded transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <CalendarPlus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Add to Calendar</span>
                      </motion.button>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>
    </div>
  );
}
