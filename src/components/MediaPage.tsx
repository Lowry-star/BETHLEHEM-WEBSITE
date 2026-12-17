import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Music2,
  Pause,
  Play,
  Radio,
  Search,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CHURCH_MEDIA,
  PENTECOST_SONGS,
  RADIO_SCHEDULE,
  SERMONS,
  type Sermon,
} from '../data/churchData';
import type { MediaSubPage } from '../types/routing';
import { AudioBars, EASE_OUT_EXPO, Reveal, SPRING_SNAPPY, StaggerGrid, StaggerItem } from './MotionPrimitives';
import { PageBanner } from './PageBanner';
import { SafeImage } from './SafeImage';

const SERIES_FILTERS = [
  'All Media',
  'Possessing the Nations',
  'Prayer Clinics',
  'Pentecost Foundations',
] as const;

interface MediaPageProps {
  subPage: MediaSubPage;
  onSelectSubPage: (sub: MediaSubPage) => void;
  radioPlaying: boolean;
  onRadioToggle: (forcePlay?: boolean) => void;
  onNavigateHome: () => void;
}

const MEDIA_META: Record<
  MediaSubPage,
  { label: string; title: string; description: string }
> = {
  radio: {
    label: 'Pent Radio',
    title: 'Pent Radio — Daily Broadcast & Devotions.',
    description:
      'Stream morning glory devotions, Pentecostal choral praise, midday prayer clinics, and evening Scripture exposition across Bethlehem District.',
  },
  sermons: {
    label: 'Sermon Videos & Audio',
    title: 'District Sermon Archive & Study Guides.',
    description:
      'Listen to recent Sunday and midweek messages preached in Bethlehem District, review Scripture readings, and discuss home cell questions.',
  },
  songs: {
    label: 'Pentecost Songs',
    title: 'Pentecost Songs & Congregational Hymnal.',
    description:
      'Read bilingual praise lyrics, invocation hymns, and key signatures sung across Bethlehem District Sunday services and conventions.',
  },
};

function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = Math.floor(totalSeconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function MediaPage({
  subPage,
  radioPlaying,
  onRadioToggle,
  onNavigateHome,
}: MediaPageProps) {
  const [selectedSeries, setSelectedSeries] = useState<(typeof SERIES_FILTERS)[number]>('All Media');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSermonId, setActiveSermonId] = useState<string>(SERMONS[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<1 | 1.25 | 1.5>(1);
  const [showStudyGuide, setShowStudyGuide] = useState(false);
  const [radioSeconds, setRadioSeconds] = useState(0);
  const [expandedSongId, setExpandedSongId] = useState<string>(PENTECOST_SONGS[0].id);

  const meta = MEDIA_META[subPage];

  const activeSermon: Sermon = useMemo(
    () => SERMONS.find((s) => s.id === activeSermonId) ?? SERMONS[0],
    [activeSermonId]
  );

  const filteredSermons = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return SERMONS.filter((sermon) => {
      const matchesSeries =
        selectedSeries === 'All Media' || sermon.series === selectedSeries;
      const matchesQuery =
        !query ||
        sermon.title.toLowerCase().includes(query) ||
        sermon.scripture.toLowerCase().includes(query) ||
        sermon.speaker.toLowerCase().includes(query);
      return matchesSeries && matchesQuery;
    });
  }, [selectedSeries, searchQuery]);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + playbackSpeed;
        if (next >= activeSermon.durationSeconds) {
          setIsPlaying(false);
          return 0;
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isPlaying, playbackSpeed, activeSermon.durationSeconds]);

  useEffect(() => {
    if (!radioPlaying) return;
    const interval = window.setInterval(() => {
      setRadioSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [radioPlaying]);

  const handleSelectSermon = (sermon: Sermon) => {
    if (sermon.id === activeSermon.id) {
      setIsPlaying((prev) => !prev);
      return;
    }
    onRadioToggle(false);
    setActiveSermonId(sermon.id);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handleRadioClick = () => {
    if (!radioPlaying) {
      setIsPlaying(false);
    }
    onRadioToggle();
  };

  const cycleSpeed = () => {
    setPlaybackSpeed((prev) => (prev === 1 ? 1.25 : prev === 1.25 ? 1.5 : 1));
  };

  return (
    <div>
      <PageBanner
        kicker="Media & Resources"
        title={meta.title}
        description={meta.description}
        onNavigateHome={onNavigateHome}
      />

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          {/* Dedicated Page 1: Pent Radio */}
          {subPage === 'radio' && (
            <div className="max-w-4xl space-y-8">
              <Reveal>
                <div className="bg-[#0B2545] text-white rounded p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="flex items-start sm:items-center gap-4">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={handleRadioClick}
                      aria-label={radioPlaying ? 'Pause Pent Radio stream' : 'Play Pent Radio stream'}
                      className="w-14 h-14 rounded-full bg-[#F5C451] hover:bg-[#E5B33E] text-[#0B2545] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                    >
                      {radioPlaying ? (
                        <Pause className="w-6 h-6" aria-hidden="true" />
                      ) : (
                        <Play className="w-6 h-6 ml-0.5" aria-hidden="true" />
                      )}
                    </motion.button>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-[#F5C451] font-semibold flex items-center gap-2">
                        <Radio className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Live Digital Broadcast</span>
                        <AudioBars active={radioPlaying} />
                      </p>
                      <h2 className="mt-1 text-xl sm:text-2xl font-semibold text-white">
                        Dawn Devotions &amp; District Word Hour
                      </h2>
                      <p className="mt-1 text-xs text-slate-300 tabular-nums">
                        {radioPlaying
                          ? `Streaming live · ${formatTime(radioSeconds)} elapsed`
                          : 'Click play to begin listening'}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>

              <div>
                <h3 className="text-xs uppercase tracking-widest font-semibold text-[#92680F] pb-3 border-b border-slate-200">
                  Daily Broadcast Programme Schedule (GMT · Ghana)
                </h3>
                <StaggerGrid className="divide-y divide-slate-200 border-b border-slate-200" staggerDelay={0.05}>
                  {RADIO_SCHEDULE.map((slot) => (
                    <StaggerItem key={slot.time}>
                      <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#0B2545] tabular-nums">
                          {slot.time}
                        </span>
                        <span className="text-sm font-medium text-slate-800">{slot.show}</span>
                        <span className="text-xs text-slate-500">{slot.host}</span>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
              </div>
            </div>
          )}

          {/* Dedicated Page 2: Sermon Videos & Audio */}
          {subPage === 'sermons' && (
            <div className="space-y-10">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200">
                <div
                  role="tablist"
                  aria-label="Filter sermons by series"
                  className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded w-fit"
                >
                  {SERIES_FILTERS.map((series) => {
                    const isActive = selectedSeries === series;
                    return (
                      <button
                        key={series}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelectedSeries(series)}
                        className={`relative px-3.5 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? 'text-[#0B2545] font-semibold'
                            : 'text-slate-600 hover:text-[#0B2545]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="media-series-tab-pill"
                            transition={SPRING_SNAPPY}
                            className="absolute inset-0 bg-white rounded-sm shadow-xs"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{series}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="relative">
                  <Search
                    className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search passage or speaker"
                    aria-label="Search sermons by title, passage, or speaker"
                    className="w-full sm:w-64 pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded text-[#0B2545] placeholder:text-slate-400 focus:outline-none focus:border-[#0B2545]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <motion.div
                  key={activeSermon.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                  className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#92680F]">{activeSermon.series}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeSermon.scripture}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeSermon.date}</span>
                  </div>

                  <h2 className="mt-3 text-2xl sm:text-3xl font-semibold text-[#0B2545]">
                    {activeSermon.title}
                  </h2>

                  <p className="mt-1 text-sm font-medium text-slate-600 flex items-center gap-2">
                    <span>Speaker: {activeSermon.speaker}</span>
                    {isPlaying && <AudioBars active barClassName="bg-[#0B2545]" />}
                  </p>

                  <p className="mt-4 text-[15px] leading-relaxed text-slate-600 max-w-prose">
                    {activeSermon.summary}
                  </p>

                  <div className="mt-7 pt-6 border-t border-slate-200">
                    <div className="flex items-center gap-4">
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.94 }}
                        onClick={() => {
                          if (!isPlaying) onRadioToggle(false);
                          setIsPlaying((prev) => !prev);
                        }}
                        aria-label={isPlaying ? 'Pause sermon audio' : 'Play sermon audio'}
                        className="w-11 h-11 rounded-full bg-[#0B2545] hover:bg-[#13315C] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                      >
                        {isPlaying ? (
                          <Pause className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Play className="w-4 h-4 ml-0.5" aria-hidden="true" />
                        )}
                      </motion.button>

                      <div className="flex-1 min-w-0">
                        <input
                          type="range"
                          min={0}
                          max={activeSermon.durationSeconds}
                          value={currentTime}
                          aria-label="Seek sermon audio position"
                          onChange={(e) => setCurrentTime(Number(e.target.value))}
                          className="w-full accent-[#0B2545] cursor-pointer"
                        />
                        <div className="mt-1 flex items-center justify-between text-xs text-slate-500 tabular-nums">
                          <span>{formatTime(currentTime)}</span>
                          <span>{formatTime(activeSermon.durationSeconds)}</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={cycleSpeed}
                        className="px-2.5 py-1.5 text-xs font-medium text-[#0B2545] bg-white border border-slate-300 hover:border-[#0B2545] rounded tabular-nums shrink-0 cursor-pointer"
                      >
                        {playbackSpeed}x
                      </button>
                    </div>

                    <div className="mt-5 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setShowStudyGuide((prev) => !prev)}
                        aria-expanded={showStudyGuide}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B2545] hover:text-[#92680F] cursor-pointer"
                      >
                        <BookOpen className="w-4 h-4" aria-hidden="true" />
                        <span>
                          {showStudyGuide
                            ? 'Hide Study Guide & Scripture'
                            : 'Read Study Guide & Scripture'}
                        </span>
                        {showStudyGuide ? (
                          <ChevronUp className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>

                      <span className="text-xs text-slate-500 tabular-nums">
                        {activeSermon.durationMinutes} min message
                      </span>
                    </div>

                    <AnimatePresence initial={false}>
                      {showStudyGuide && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                          className="overflow-hidden"
                        >
                          <div className="mt-5 pt-5 border-t border-slate-200 space-y-4">
                            <div>
                              <h3 className="text-xs uppercase tracking-widest text-slate-500">
                                Key Scripture Reading
                              </h3>
                              <blockquote className="mt-2 text-lg italic leading-relaxed text-[#0B2545]">
                                {activeSermon.passageText}
                              </blockquote>
                            </div>
                            <div>
                              <h3 className="text-xs uppercase tracking-widest text-slate-500">
                                Home Cell Discussion Questions
                              </h3>
                              <ol className="mt-2 space-y-2 list-decimal list-inside text-sm text-slate-600 leading-relaxed">
                                {activeSermon.reflectionQuestions.map((q) => (
                                  <li key={q}>{q}</li>
                                ))}
                              </ol>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>

                <div className="lg:col-span-5">
                  <h3 className="text-xs uppercase tracking-widest text-slate-500 pb-3 border-b border-slate-200">
                    Message Archive ({filteredSermons.length})
                  </h3>
                  {filteredSermons.length === 0 ? (
                    <div className="py-10 text-sm text-slate-500">
                      No sermons matched &ldquo;{searchQuery}&rdquo;.
                    </div>
                  ) : (
                    <ul className="divide-y divide-slate-200">
                      {filteredSermons.map((sermon) => {
                        const isSelected = sermon.id === activeSermon.id;
                        return (
                          <li key={sermon.id}>
                            <button
                              type="button"
                              onClick={() => handleSelectSermon(sermon)}
                              className={`w-full text-left py-4 px-3 -mx-3 rounded transition-all cursor-pointer flex items-start justify-between gap-4 ${
                                isSelected ? 'bg-[#F8FAFC]' : 'hover:bg-[#F8FAFC] hover:translate-x-0.5'
                              }`}
                            >
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                                  <span>{sermon.series}</span>
                                  <span aria-hidden="true">·</span>
                                  <span>{sermon.scripture}</span>
                                  <span aria-hidden="true">·</span>
                                  <span className="tabular-nums">{sermon.durationMinutes} min</span>
                                </div>
                                <p className="mt-1 text-lg font-semibold text-[#0B2545]">
                                  {sermon.title}
                                </p>
                                <p className="mt-0.5 text-xs text-slate-500">
                                  {sermon.speaker} <span aria-hidden="true">·</span> {sermon.date}
                                </p>
                              </div>

                              <span className="mt-1 inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-300 text-[#0B2545] shrink-0">
                                {isSelected && isPlaying ? (
                                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                                ) : (
                                  <Play className="w-3.5 h-3.5 ml-0.5" aria-hidden="true" />
                                )}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Dedicated Page 3: Pentecost Songs */}
          {subPage === 'songs' && (
            <div className="space-y-8">
              <Reveal>
                <figure>
                  <div className="group aspect-[16/7] overflow-hidden rounded-t border border-slate-200 bg-slate-100">
                    <SafeImage
                      src={CHURCH_MEDIA.ministryChoir}
                      alt="Chapel choir hymnal and sheet music on wooden lectern"
                      fallbackTitle="Pentecost Songs & Hymnal"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="px-5 py-3.5 bg-[#F8FAFC] border-x border-b border-slate-200 rounded-b flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <span className="text-base font-semibold text-[#0B2545]">
                      District Music &amp; Choir Desk
                    </span>
                    <span className="text-xs uppercase tracking-wider font-semibold text-[#92680F]">
                      Worship &amp; Hymnal Leadership · Bethlehem District
                    </span>
                  </figcaption>
                </figure>
              </Reveal>

              <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6" staggerDelay={0.07}>
                {PENTECOST_SONGS.map((song) => {
                  const isOpen = expandedSongId === song.id;
                  return (
                    <StaggerItem key={song.id}>
                      <article className="h-full bg-[#F8FAFC] border border-slate-200 hover:border-[#0B2545]/30 rounded p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                            <span className="font-semibold text-[#92680F] tabular-nums">
                              {song.number} · {song.category}
                            </span>
                            <span>{song.keySignature}</span>
                          </div>
                          <h2 className="mt-2 text-xl font-semibold text-[#0B2545]">{song.title}</h2>
                          <AnimatePresence mode="wait" initial={false}>
                            <motion.pre
                              key={isOpen ? `${song.id}-full` : `${song.id}-preview`}
                              initial={{ opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                              className="mt-4 font-sans text-sm leading-relaxed text-slate-700 whitespace-pre-wrap"
                            >
                              {isOpen
                                ? song.lyrics
                                : song.lyrics.split('\n').slice(0, 2).join('\n') + '...'}
                            </motion.pre>
                          </AnimatePresence>
                        </div>
                        <div className="mt-4 pt-4 border-t border-slate-200">
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setExpandedSongId(isOpen ? '' : song.id)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B2545] hover:text-[#92680F] transition-colors cursor-pointer"
                          >
                            <Music2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{isOpen ? 'Collapse Full Lyrics' : 'Read Full Chorus & Lyrics'}</span>
                          </motion.button>
                        </div>
                      </article>
                    </StaggerItem>
                  );
                })}
              </StaggerGrid>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
