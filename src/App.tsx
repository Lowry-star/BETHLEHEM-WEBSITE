import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AboutPage } from './components/AboutPage';
import { AssembliesPage } from './components/AssembliesPage';
import { ConnectPage } from './components/ConnectPage';
import { EventsPage } from './components/EventsPage';
import { Footer } from './components/Footer';
import { Header, type NavCommand } from './components/Header';
import { HomePage } from './components/HomePage';
import { MediaPage } from './components/MediaPage';
import { MinistriesPage } from './components/MinistriesPage';
import { EASE_OUT_EXPO, ScrollProgressBar } from './components/MotionPrimitives';
import { ASSEMBLIES, type AssemblyArea, type EventCategory } from './data/churchData';
import {
  areaToSlug,
  parseHashRoute,
  type AboutSubPage,
  type ConnectSubPage,
  type MediaSubPage,
  type MinistrySubPage,
  type PageId,
} from './types/routing';

export default function App() {
  const initialRoute = parseHashRoute(window.location.hash);

  const [activePage, setActivePage] = useState<PageId>(initialRoute.page ?? 'home');
  const [aboutSub, setAboutSub] = useState<AboutSubPage>(initialRoute.aboutSub ?? 'who-we-are');
  const [ministrySub, setMinistrySub] = useState<MinistrySubPage>(
    initialRoute.ministrySub ?? 'evangelism'
  );
  const [mediaSub, setMediaSub] = useState<MediaSubPage>(initialRoute.mediaSub ?? 'sermons');
  const [radioPlaying, setRadioPlaying] = useState(initialRoute.mediaSub === 'radio');
  const [selectedArea, setSelectedArea] = useState<AssemblyArea>(
    initialRoute.assemblyArea ?? 'All Assemblies'
  );
  const [eventCategory, setEventCategory] = useState<EventCategory>(
    initialRoute.eventCategory ?? 'All'
  );
  const [connectSub, setConnectSub] = useState<ConnectSubPage>(initialRoute.connectSub ?? 'visit');
  const [prefilledMinistry, setPrefilledMinistry] = useState('');
  const [selectedAssembly, setSelectedAssembly] = useState(ASSEMBLIES[0].name);

  const applyRoute = useCallback((hash: string) => {
    if (hash.replace(/^#\/?/, '').trim().toLowerCase() === 'ministries/networks') {
      window.history.replaceState(null, '', '#/ministries/media-ministry');
    }
    const parsed = parseHashRoute(hash);
    if (parsed.page) setActivePage(parsed.page);
    if (parsed.aboutSub) setAboutSub(parsed.aboutSub);
    if (parsed.ministrySub) setMinistrySub(parsed.ministrySub);
    if (parsed.mediaSub) {
      setMediaSub(parsed.mediaSub);
      if (parsed.mediaSub === 'radio') {
        setRadioPlaying(true);
      }
    }
    if (parsed.assemblyArea) setSelectedArea(parsed.assemblyArea);
    if (parsed.eventCategory) setEventCategory(parsed.eventCategory);
    if (parsed.connectSub) setConnectSub(parsed.connectSub);
  }, []);

  useEffect(() => {
    if (window.location.hash.replace(/^#\/?/, '').trim().toLowerCase() === 'ministries/networks') {
      window.history.replaceState(null, '', '#/ministries/media-ministry');
    }
    const onHashChange = () => {
      applyRoute(window.location.hash);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [applyRoute]);

  const navigateTo = (page: PageId, subHash?: string) => {
    const targetHash =
      page === 'home' ? '#/' : subHash ? `#/${page}/${subHash}` : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      applyRoute(targetHash);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateCommand = (command: NavCommand) => {
    switch (command.type) {
      case 'home':
        navigateTo('home');
        break;
      case 'about':
        setAboutSub(command.sub);
        navigateTo('about', command.sub);
        break;
      case 'ministry':
        setMinistrySub(command.sub);
        navigateTo('ministries', command.sub);
        break;
      case 'media':
        setMediaSub(command.sub);
        if (command.sub === 'radio') setRadioPlaying(true);
        navigateTo('media', command.sub);
        break;
      case 'assemblies':
        setSelectedArea(command.area);
        navigateTo('assemblies', areaToSlug(command.area));
        break;
      case 'events':
        setEventCategory(command.category);
        navigateTo('events', command.category.toLowerCase());
        break;
      case 'connect':
        setConnectSub(command.sub);
        navigateTo('connect', command.sub);
        break;
    }
  };

  const handleInquireMinistry = (ministryName: string) => {
    setPrefilledMinistry(ministryName);
    setConnectSub('visit');
    navigateTo('connect', 'visit');
  };

  const handleSelectAssemblyForVisit = (assemblyName: string) => {
    setSelectedAssembly(assemblyName);
    setConnectSub('visit');
    navigateTo('connect', 'visit');
  };

  const routeKey = `${activePage}:${
    activePage === 'about'
      ? aboutSub
      : activePage === 'ministries'
      ? ministrySub
      : activePage === 'media'
      ? mediaSub
      : activePage === 'assemblies'
      ? selectedArea
      : activePage === 'events'
      ? eventCategory
      : activePage === 'connect'
      ? connectSub
      : 'index'
  }`;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#0B2545]">
        <ScrollProgressBar />
        <Header
          activePage={activePage}
          onPlanVisitClick={() => {
            setConnectSub('visit');
            navigateTo('connect', 'visit');
          }}
          onNavigateCommand={handleNavigateCommand}
        />

        <main className="flex-1 overflow-x-clip">
          <AnimatePresence mode="wait">
            <motion.div
              key={routeKey}
              initial={{ opacity: 0, y: 12, scale: 0.994 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.28, ease: EASE_OUT_EXPO },
              }}
              exit={{
                opacity: 0,
                y: -6,
                scale: 0.996,
                transition: { duration: 0.16, ease: EASE_OUT_EXPO },
              }}
            >
              {activePage === 'home' && (
                <HomePage
                  onNavigatePage={navigateTo}
                  radioPlaying={radioPlaying}
                  onToggleRadio={() => setRadioPlaying((prev) => !prev)}
                />
              )}

              {activePage === 'about' && (
                <AboutPage
                  subPage={aboutSub}
                  onSelectSubPage={(sub) => {
                    setAboutSub(sub);
                    navigateTo('about', sub);
                  }}
                  onNavigateHome={() => navigateTo('home')}
                />
              )}

              {activePage === 'ministries' && (
                <MinistriesPage
                  subPage={ministrySub}
                  onSelectMinistry={(sub) => {
                    setMinistrySub(sub);
                    navigateTo('ministries', sub);
                  }}
                  onInquireMinistry={handleInquireMinistry}
                  onNavigateHome={() => navigateTo('home')}
                />
              )}

              {activePage === 'media' && (
                <MediaPage
                  subPage={mediaSub}
                  onSelectSubPage={(sub) => {
                    setMediaSub(sub);
                    if (sub === 'radio') setRadioPlaying(true);
                    navigateTo('media', sub);
                  }}
                  radioPlaying={radioPlaying}
                  onRadioToggle={(forcePlay) =>
                    setRadioPlaying((prev) => (typeof forcePlay === 'boolean' ? forcePlay : !prev))
                  }
                  onNavigateHome={() => navigateTo('home')}
                />
              )}

              {activePage === 'assemblies' && (
                <AssembliesPage
                  area={selectedArea}
                  onSelectArea={(area) => {
                    setSelectedArea(area);
                    navigateTo('assemblies', areaToSlug(area));
                  }}
                  onSelectAssemblyForVisit={handleSelectAssemblyForVisit}
                  onNavigateHome={() => navigateTo('home')}
                />
              )}

              {activePage === 'events' && (
                <EventsPage
                  category={eventCategory}
                  onSelectCategory={(cat) => {
                    setEventCategory(cat);
                    navigateTo('events', cat.toLowerCase());
                  }}
                  onNavigateHome={() => navigateTo('home')}
                />
              )}

              {activePage === 'connect' && (
                <ConnectPage
                  subPage={connectSub}
                  onSelectSubPage={(sub) => {
                    setConnectSub(sub);
                    navigateTo('connect', sub);
                  }}
                  prefilledMinistry={prefilledMinistry}
                  selectedAssembly={selectedAssembly}
                  onAssemblyChange={setSelectedAssembly}
                  onNavigateHome={() => navigateTo('home')}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigatePage={navigateTo} />
      </div>
    </MotionConfig>
  );
}
