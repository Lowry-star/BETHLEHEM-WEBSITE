import type { AssemblyArea, EventCategory } from '../data/churchData';

export type PageId =
  | 'home'
  | 'about'
  | 'ministries'
  | 'media'
  | 'assemblies'
  | 'events'
  | 'connect';

export type AboutSubPage = 'who-we-are' | 'tenets' | 'core-values' | 'history' | 'leadership';
export type MinistrySubPage =
  | 'evangelism'
  | 'womens-ministry'
  | 'mens-ministry'
  | 'youth-pensa'
  | 'childrens-ministry'
  | 'media-ministry';
export type MediaSubPage = 'radio' | 'sermons' | 'songs';
export type ConnectSubPage = 'visit' | 'prayer' | 'give';

export type NavCommand =
  | { type: 'home' }
  | { type: 'about'; sub: AboutSubPage }
  | { type: 'ministry'; sub: MinistrySubPage }
  | { type: 'media'; sub: MediaSubPage }
  | { type: 'assemblies'; area: AssemblyArea }
  | { type: 'events'; category: EventCategory }
  | { type: 'connect'; sub: ConnectSubPage };

export interface RouteState {
  page: PageId;
  aboutSub: AboutSubPage;
  ministrySub: MinistrySubPage;
  mediaSub: MediaSubPage;
  assemblyArea: AssemblyArea;
  eventCategory: EventCategory;
  connectSub: ConnectSubPage;
}

const AREA_SLUG_MAP: Record<string, AssemblyArea> = {
  'all': 'All Assemblies',
  'bethlehem-central': 'Bethlehem Central',
  'freetown': 'Freetown',
  'golf-city': 'Golf City',
  'english': 'English',
  'peniel': 'Peniel',
};

export function areaToSlug(area: AssemblyArea): string {
  switch (area) {
    case 'Bethlehem Central':
      return 'bethlehem-central';
    case 'Freetown':
      return 'freetown';
    case 'Golf City':
      return 'golf-city';
    case 'English':
      return 'english';
    case 'Peniel':
      return 'peniel';
    default:
      return 'all';
  }
}

export function parseHashRoute(hash: string): Partial<RouteState> {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (!cleaned) {
    return { page: 'home' };
  }

  const [segment, sub] = cleaned.split('/');

  switch (segment) {
    case 'about': {
      const valid: AboutSubPage[] = [
        'who-we-are',
        'tenets',
        'core-values',
        'history',
        'leadership',
      ];
      const aboutSub = valid.includes(sub as AboutSubPage)
        ? (sub as AboutSubPage)
        : 'who-we-are';
      return { page: 'about', aboutSub };
    }
    case 'ministries': {
      const valid: MinistrySubPage[] = [
        'evangelism',
        'womens-ministry',
        'mens-ministry',
        'youth-pensa',
        'childrens-ministry',
        'media-ministry',
      ];
      const normalizedSub = sub === 'networks' ? 'media-ministry' : sub;
      const ministrySub = valid.includes(normalizedSub as MinistrySubPage)
        ? (normalizedSub as MinistrySubPage)
        : 'evangelism';
      return { page: 'ministries', ministrySub };
    }
    case 'media': {
      const mediaSub: MediaSubPage =
        sub === 'radio' ? 'radio' : sub === 'songs' ? 'songs' : 'sermons';
      return { page: 'media', mediaSub };
    }
    case 'assemblies': {
      const assemblyArea = (sub && AREA_SLUG_MAP[sub]) || 'All Assemblies';
      return { page: 'assemblies', assemblyArea };
    }
    case 'events': {
      const eventCategory: EventCategory =
        sub === 'conferences'
          ? 'Conferences'
          : sub === 'worship'
          ? 'Worship'
          : sub === 'outreach'
          ? 'Outreach'
          : 'All';
      return { page: 'events', eventCategory };
    }
    case 'connect': {
      const connectSub: ConnectSubPage =
        sub === 'prayer' ? 'prayer' : sub === 'give' ? 'give' : 'visit';
      return { page: 'connect', connectSub };
    }
    default:
      return { page: 'home' };
  }
}
