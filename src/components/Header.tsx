import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { ArrowRight, ChevronDown, Menu, Search, X } from 'lucide-react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { searchSite, type SearchEntry } from '../data/searchIndex';
import type { NavCommand, PageId } from '../types/routing';
import { CopLogo } from './CopLogo';
import { EASE_OUT_EXPO, SPRING_SNAPPY } from './MotionPrimitives';

export type { NavCommand } from '../types/routing';

interface SubMenuItem {
  label: string;
  command: NavCommand;
}

interface TopNavGroup {
  id: PageId;
  label: string;
  defaultCommand: NavCommand;
  items: SubMenuItem[];
}

const NAV_GROUPS: TopNavGroup[] = [
  {
    id: 'about',
    label: 'About Us',
    defaultCommand: { type: 'about', sub: 'who-we-are' },
    items: [
      { label: 'Who We Are', command: { type: 'about', sub: 'who-we-are' } },
      { label: 'Beliefs, Tenets & Principles', command: { type: 'about', sub: 'tenets' } },
      { label: 'Core Values', command: { type: 'about', sub: 'core-values' } },
      { label: 'History', command: { type: 'about', sub: 'history' } },
      { label: 'Meet the Leadership', command: { type: 'about', sub: 'leadership' } },
    ],
  },
  {
    id: 'ministries',
    label: 'Ministries',
    defaultCommand: { type: 'ministry', sub: 'evangelism' },
    items: [
      { label: 'Evangelism Ministry', command: { type: 'ministry', sub: 'evangelism' } },
      { label: 'Women’s Ministry & Virtuous Ladies', command: { type: 'ministry', sub: 'womens-ministry' } },
      { label: 'Men Ministry (PEMEM)', command: { type: 'ministry', sub: 'mens-ministry' } },
      { label: 'Youth Ministry', command: { type: 'ministry', sub: 'youth-pensa' } },
      { label: 'Children’s Ministry', command: { type: 'ministry', sub: 'childrens-ministry' } },
      { label: 'Media Ministry', command: { type: 'ministry', sub: 'media-ministry' } },
    ],
  },
  {
    id: 'media',
    label: 'Media',
    defaultCommand: { type: 'media', sub: 'sermons' },
    items: [
      { label: 'Pent Radio & Broadcasts', command: { type: 'media', sub: 'radio' } },
      { label: 'Sermon Audio & Study Guides', command: { type: 'media', sub: 'sermons' } },
      { label: 'Pentecost Songs & Hymnal', command: { type: 'media', sub: 'songs' } },
      { label: 'Connect with Bethlehem District', command: { type: 'connect', sub: 'visit' } },
    ],
  },
  {
    id: 'assemblies',
    label: 'Assemblies',
    defaultCommand: { type: 'assemblies', area: 'All Assemblies' },
    items: [
      { label: 'All District Assemblies', command: { type: 'assemblies', area: 'All Assemblies' } },
      { label: 'Bethlehem Central', command: { type: 'assemblies', area: 'Bethlehem Central' } },
      { label: 'Freetown', command: { type: 'assemblies', area: 'Freetown' } },
      { label: 'Golf City', command: { type: 'assemblies', area: 'Golf City' } },
      { label: 'English', command: { type: 'assemblies', area: 'English' } },
      { label: 'Peniel', command: { type: 'assemblies', area: 'Peniel' } },
    ],
  },
  {
    id: 'events',
    label: 'Upcoming Events',
    defaultCommand: { type: 'events', category: 'All' },
    items: [
      { label: 'All District Events', command: { type: 'events', category: 'All' } },
      { label: 'Conventions & Summits', command: { type: 'events', category: 'Conferences' } },
      { label: 'Worship & Prayer Clinics', command: { type: 'events', category: 'Worship' } },
      { label: 'Community Outreach & PENTSOS', command: { type: 'events', category: 'Outreach' } },
      { label: 'Tithes & Offering', command: { type: 'connect', sub: 'give' } },
    ],
  },
];

interface HeaderProps {
  activePage: PageId;
  onPlanVisitClick: () => void;
  onNavigateCommand: (command: NavCommand) => void;
}

export function Header({ activePage, onPlanVisitClick, onNavigateCommand }: HeaderProps) {
  const [openDesktopMenu, setOpenDesktopMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobileGroup, setExpandedMobileGroup] = useState<string | null>('about');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeResultIdx, setActiveResultIdx] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 10);
  });

  const searchResults = useMemo(() => searchSite(searchQuery, 8), [searchQuery]);

  useEffect(() => {
    setActiveResultIdx(0);
  }, [searchQuery, searchOpen]);

  useEffect(() => {
    if (searchOpen) {
      const timer = window.setTimeout(() => {
        searchInputRef.current?.focus();
      }, 40);
      return () => window.clearTimeout(timer);
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpenDesktopMenu(null);
        setMobileOpen(false);
        setSearchOpen(true);
        return;
      }
      if (e.key === 'Escape') {
        setOpenDesktopMenu(null);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDesktopMenu(null);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleDesktopEnter = (id: string) => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenDesktopMenu(id);
  };

  const handleDesktopLeave = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenDesktopMenu(null);
    }, 130);
  };

  const handleSelect = (command: NavCommand) => {
    setOpenDesktopMenu(null);
    setMobileOpen(false);
    setSearchOpen(false);
    setSearchQuery('');
    onNavigateCommand(command);
  };

  const openSearch = () => {
    setOpenDesktopMenu(null);
    setMobileOpen(false);
    setSearchOpen(true);
  };

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery('');
  };

  const handleSearchInputKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (searchResults.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveResultIdx((prev) => (prev + 1) % searchResults.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveResultIdx((prev) => (prev - 1 + searchResults.length) % searchResults.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target: SearchEntry | undefined = searchResults[activeResultIdx];
      if (target) {
        handleSelect(target.command);
      }
    }
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-slate-200 shadow-sm'
          : 'bg-white/95 backdrop-blur-sm border-slate-200/80'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4 lg:gap-6">
        {searchOpen ? (
          <motion.div
            key="header-search-bar"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
            className="w-full flex items-center gap-3"
          >
            <Search className="w-4 h-4 text-[#92680F] shrink-0" aria-hidden="true" />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearchInputKeyDown}
              placeholder="Search assemblies, ministries, sermons, events, tenets, or giving..."
              aria-label="Search Bethlehem District website"
              className="w-full py-2 text-sm text-[#0B2545] placeholder:text-slate-400 bg-transparent focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  searchInputRef.current?.focus();
                }}
                className="text-xs font-medium text-slate-500 hover:text-[#0B2545] px-2 py-1 cursor-pointer whitespace-nowrap"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={closeSearch}
              aria-label="Close search"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-[#0B2545] hover:bg-slate-100 rounded transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Esc</span>
            </button>
          </motion.div>
        ) : (
          <>
            {/* Zone 1: Single-line Brand crest + wordmark linking to Home page */}
            <motion.a
              href="#/"
              whileHover={{ opacity: 0.9 }}
              whileTap={{ scale: 0.98 }}
              onClick={(e) => {
                e.preventDefault();
                handleSelect({ type: 'home' });
              }}
              className="group inline-flex items-center gap-2.5 text-base sm:text-lg font-bold tracking-tight text-[#0B2545] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B2545]"
            >
              <CopLogo className="w-9 h-9 transition-transform duration-300 group-hover:scale-105" />
              <span>Bethlehem District</span>
            </motion.a>

            {/* Zone 2: Single-line nav links with Home and animated dropdown submenus */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-sm font-medium text-slate-600"
            >
              <button
                type="button"
                onClick={() => handleSelect({ type: 'home' })}
                className={`relative inline-flex items-center py-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B2545] ${
                  activePage === 'home'
                    ? 'text-[#0B2545] font-semibold'
                    : 'hover:text-[#0B2545]'
                }`}
              >
                <span>Home</span>
                {activePage === 'home' && (
                  <motion.span
                    layoutId="header-active-underline"
                    transition={SPRING_SNAPPY}
                    className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#B48218]"
                    aria-hidden="true"
                  />
                )}
              </button>

              {NAV_GROUPS.map((group) => {
                const isOpen = openDesktopMenu === group.id;
                const isActivePage = activePage === group.id;
                return (
                  <div
                    key={group.id}
                    className="relative"
                    onMouseEnter={() => handleDesktopEnter(group.id)}
                    onMouseLeave={handleDesktopLeave}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      onClick={() => handleSelect(group.defaultCommand)}
                      className={`relative inline-flex items-center gap-1 py-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B2545] ${
                        isActivePage || isOpen
                          ? 'text-[#0B2545] font-semibold'
                          : 'hover:text-[#0B2545]'
                      }`}
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#0B2545]' : 'text-slate-400'
                        }`}
                        aria-hidden="true"
                      />
                      {isActivePage && (
                        <motion.span
                          layoutId="header-active-underline"
                          transition={SPRING_SNAPPY}
                          className="absolute left-0 right-0 bottom-0 h-0.5 bg-[#B48218]"
                          aria-hidden="true"
                        />
                      )}
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          role="menu"
                          aria-label={`${group.label} submenu`}
                          initial={{ opacity: 0, y: 8, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 4, scale: 0.98 }}
                          transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                          className="absolute left-0 top-full mt-1 w-64 bg-white border border-slate-200 rounded shadow-xl py-2 z-50 origin-top-left"
                        >
                          {group.items.map((item) => (
                            <button
                              key={item.label}
                              type="button"
                              role="menuitem"
                              onClick={() => handleSelect(item.command)}
                              className="w-full text-left px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-[#F8FAFC] hover:text-[#0B2545] hover:pl-5 transition-all duration-150 cursor-pointer whitespace-nowrap truncate"
                            >
                              {item.label}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>

            {/* Zone 3: Search + primary CTA + mobile toggle */}
            <div className="flex items-center gap-2.5 shrink-0">
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                onClick={openSearch}
                aria-label="Search site"
                aria-expanded={searchOpen}
                className="inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-2 text-xs font-medium text-slate-600 hover:text-[#0B2545] bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200 hover:border-slate-300 rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2545]"
              >
                <Search className="w-4 h-4 text-[#0B2545]" aria-hidden="true" />
                <span className="hidden xl:inline">Search</span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={onPlanVisitClick}
                className="hidden sm:inline-flex items-center justify-center px-4 xl:px-5 py-2.5 text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#13315C] rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2545]"
              >
                Connect With Us
              </motion.button>

              <button
                type="button"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((prev) => !prev)}
                className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#0B2545] hover:bg-slate-100 rounded transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0B2545]"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </>
        )}
      </div>

      {/* Live Search Results Panel */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
            className="absolute left-0 right-0 top-full bg-white border-b border-slate-200 shadow-xl z-50"
          >
            <div className="max-w-4xl mx-auto px-6 py-4 max-h-[70vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                <p className="text-[11px] uppercase tracking-widest font-semibold text-[#92680F]">
                  {searchQuery.trim()
                    ? `${searchResults.length} ${searchResults.length === 1 ? 'Result' : 'Results'} for "${searchQuery.trim()}"`
                    : 'Quick Shortcuts'}
                </p>
                <span className="hidden sm:inline text-[11px] text-slate-400">
                  Use ↑ ↓ to navigate · Enter to open
                </span>
              </div>

              {searchResults.length === 0 ? (
                <div className="py-8 text-center space-y-2">
                  <p className="text-sm font-medium text-[#0B2545]">
                    No matches found for &ldquo;{searchQuery.trim()}&rdquo;.
                  </p>
                  <p className="text-xs text-slate-500">
                    Try searching for Bethlehem Central, Freetown, Golf City, English, Peniel,
                    Youth, Tenets, or Tithes.
                  </p>
                </div>
              ) : (
                <ul role="listbox" aria-label="Search results" className="divide-y divide-slate-100">
                  {searchResults.map((item, idx) => {
                    const isHighlighted = idx === activeResultIdx;
                    return (
                      <li key={item.id} role="option" aria-selected={isHighlighted}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveResultIdx(idx)}
                          onClick={() => handleSelect(item.command)}
                          className={`w-full text-left py-3 px-3 rounded flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                            isHighlighted ? 'bg-[#F8FAFC]' : 'hover:bg-[#F8FAFC]'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="text-[11px] uppercase tracking-widest font-semibold text-[#92680F]">
                              {item.category}
                            </p>
                            <p className="text-sm font-semibold text-[#0B2545] truncate">
                              {item.title}
                            </p>
                            <p className="text-xs text-slate-500 truncate">{item.subtitle}</p>
                          </div>
                          <ArrowRight
                            className={`w-4 h-4 shrink-0 transition-transform ${
                              isHighlighted
                                ? 'text-[#0B2545] translate-x-0.5'
                                : 'text-slate-400'
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer with Animated Expandable Submenus */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            className="lg:hidden border-t border-slate-200 bg-white px-6 py-4 max-h-[80vh] overflow-y-auto space-y-2"
          >
            <nav aria-label="Mobile Navigation" className="divide-y divide-slate-100">
              <div className="py-2">
                <button
                  type="button"
                  onClick={() => handleSelect({ type: 'home' })}
                  className="w-full text-left py-2 text-base font-semibold text-[#0B2545] cursor-pointer"
                >
                  Home
                </button>
              </div>
              {NAV_GROUPS.map((group) => {
                const expanded = expandedMobileGroup === group.id;
                return (
                  <div key={group.id} className="py-2">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() =>
                        setExpandedMobileGroup((prev) => (prev === group.id ? null : group.id))
                      }
                      className="w-full py-2 flex items-center justify-between text-base font-semibold text-[#0B2545] cursor-pointer"
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-150 ${expanded ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {expanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                          className="pl-3 pb-2 space-y-1 overflow-hidden"
                        >
                          {group.items.map((item) => (
                            <button
                              key={item.label}
                              type="button"
                              onClick={() => handleSelect(item.command)}
                              className="w-full text-left py-2 text-sm text-slate-600 hover:text-[#0B2545] cursor-pointer"
                            >
                              {item.label}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onPlanVisitClick();
                }}
                className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#13315C] rounded transition-colors cursor-pointer"
              >
                Connect With Us
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
