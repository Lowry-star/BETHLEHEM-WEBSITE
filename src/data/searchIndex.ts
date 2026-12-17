import {
  ASSEMBLIES,
  CHURCH_HISTORY,
  CORE_VALUES,
  LEADERSHIP,
  MINISTRIES,
  PENTECOST_SONGS,
  RADIO_SCHEDULE,
  SERMONS,
  TENETS_OF_FAITH,
  UPCOMING_EVENTS,
} from './churchData';
import type { NavCommand } from '../types/routing';

export type SearchCategory =
  | 'Assembly'
  | 'Ministry'
  | 'Sermon'
  | 'Hymn'
  | 'Event'
  | 'About'
  | 'Connect';

export interface SearchEntry {
  id: string;
  title: string;
  category: SearchCategory;
  subtitle: string;
  keywords: string;
  command: NavCommand;
}

const STATIC_ENTRIES: SearchEntry[] = [
  {
    id: 'page-home',
    title: 'Bethlehem District Home',
    category: 'About',
    subtitle: 'The Church of Pentecost · Bethlehem District (Ashaiman Area)',
    keywords: 'home landing 2026 theme possessing the nations ashaiman area',
    command: { type: 'home' },
  },
  {
    id: 'page-all-assemblies',
    title: 'All 5 District Assemblies',
    category: 'Assembly',
    subtitle: 'Bethlehem Central, Freetown, Golf City, English & Peniel',
    keywords: 'assemblies branches churches locator find church gps sunday service times',
    command: { type: 'assemblies', area: 'All Assemblies' },
  },
  {
    id: 'page-who-we-are',
    title: 'Who We Are & Vision 2028',
    category: 'About',
    subtitle: 'District mission, Vision 2028 agenda, and Ashaiman Area fellowship',
    keywords: 'about vision 2028 possessing the nations mission beliefs church of pentecost',
    command: { type: 'about', sub: 'who-we-are' },
  },
  {
    id: 'page-core-values',
    title: 'Core Values of The Church of Pentecost',
    category: 'About',
    subtitle: 'Evangelism, Discipleship, Intensive Prayer, Excellence & Integrity',
    keywords: CORE_VALUES.join(' ').toLowerCase(),
    command: { type: 'about', sub: 'core-values' },
  },
  {
    id: 'page-history',
    title: 'Our History (1937 – Present)',
    category: 'About',
    subtitle: 'From Rev. James McKeown in Asamankese to Bethlehem District',
    keywords: CHURCH_HISTORY.map((h) => `${h.year} ${h.title} ${h.detail}`).join(' ').toLowerCase(),
    command: { type: 'about', sub: 'history' },
  },
  {
    id: 'page-radio',
    title: 'Pent Radio & Daily Broadcasts',
    category: 'Sermon',
    subtitle: 'Listen live & browse daily devotion, prayer, and teaching schedule',
    keywords: RADIO_SCHEDULE.map((r) => `${r.show} ${r.host} ${r.time}`).join(' ').toLowerCase() + ' radio live broadcast audio',
    command: { type: 'media', sub: 'radio' },
  },
  {
    id: 'page-visit',
    title: 'Plan a Visit',
    category: 'Connect',
    subtitle: 'RSVP to worship with us at any Bethlehem District assembly',
    keywords: 'visit sunday welcome stewards rsvp directions contact address phone email',
    command: { type: 'connect', sub: 'visit' },
  },
  {
    id: 'page-prayer',
    title: 'Submit a Prayer Request',
    category: 'Connect',
    subtitle: 'Share a confidential prayer intention with the District Pastorate',
    keywords: 'prayer request intercession pastorate confidential prayer clinic',
    command: { type: 'connect', sub: 'prayer' },
  },
  {
    id: 'page-give',
    title: 'Tithes, Offerings & Missions Giving',
    category: 'Connect',
    subtitle: 'Support local assemblies, PENTSOS outreach & missions in GHS',
    keywords: 'tithes offering give donate stewardship momo missions building fund ghs',
    command: { type: 'connect', sub: 'give' },
  },
];

const ASSEMBLY_ENTRIES: SearchEntry[] = ASSEMBLIES.map((branch) => ({
  id: `search-${branch.id}`,
  title: branch.name,
  category: 'Assembly',
  subtitle: `${branch.sundayTime} · ${branch.digitalAddress}`,
  keywords: `${branch.name} ${branch.area} ${branch.address} ${branch.digitalAddress} ${branch.presidingOfficer} ${branch.sundayTime} ${branch.midweekTime}`.toLowerCase(),
  command: { type: 'assemblies', area: branch.area },
}));

const MINISTRY_ENTRIES: SearchEntry[] = MINISTRIES.map((m) => ({
  id: `search-ministry-${m.id}`,
  title: m.name,
  category: 'Ministry',
  subtitle: m.schedule,
  keywords: `${m.name} ${m.subGroup ?? ''} ${m.scope} ${m.description} ${m.pillars.join(' ')}`.toLowerCase(),
  command: { type: 'ministry', sub: m.id },
}));

const SERMON_ENTRIES: SearchEntry[] = SERMONS.map((s) => ({
  id: `search-${s.id}`,
  title: s.title,
  category: 'Sermon',
  subtitle: `${s.series} · ${s.scripture}`,
  keywords: `${s.title} ${s.series} ${s.scripture} ${s.speaker} ${s.summary} ${s.date}`.toLowerCase(),
  command: { type: 'media', sub: 'sermons' },
}));

const SONG_ENTRIES: SearchEntry[] = PENTECOST_SONGS.map((song) => ({
  id: `search-${song.id}`,
  title: `${song.number}: ${song.title}`,
  category: 'Hymn',
  subtitle: `${song.category} · ${song.keySignature}`,
  keywords: `${song.number} ${song.title} ${song.category} ${song.lyrics}`.toLowerCase(),
  command: { type: 'media', sub: 'songs' },
}));

const EVENT_ENTRIES: SearchEntry[] = UPCOMING_EVENTS.map((ev) => ({
  id: `search-${ev.id}`,
  title: ev.title,
  category: 'Event',
  subtitle: `${ev.month} ${ev.day}, ${ev.year} · ${ev.location}`,
  keywords: `${ev.title} ${ev.category} ${ev.location} ${ev.description} ${ev.month} ${ev.year}`.toLowerCase(),
  command: { type: 'events', category: ev.category },
}));

const LEADER_ENTRIES: SearchEntry[] = LEADERSHIP.map((l) => ({
  id: `search-${l.id}`,
  title: l.name,
  category: 'About',
  subtitle: l.role,
  keywords: `${l.name} ${l.role} ${l.bio} leadership presbytery pastor`.toLowerCase(),
  command: { type: 'about', sub: 'leadership' },
}));

const TENET_ENTRIES: SearchEntry[] = TENETS_OF_FAITH.map((t) => ({
  id: `search-tenet-${t.number}`,
  title: `Tenet ${t.number}: ${t.title}`,
  category: 'About',
  subtitle: 'The Eleven Tenets of Faith',
  keywords: `tenets beliefs doctrine ${t.number} ${t.title} ${t.summary}`.toLowerCase(),
  command: { type: 'about', sub: 'tenets' },
}));

export const SEARCH_INDEX: SearchEntry[] = [
  ...ASSEMBLY_ENTRIES,
  ...MINISTRY_ENTRIES,
  ...EVENT_ENTRIES,
  ...SERMON_ENTRIES,
  ...SONG_ENTRIES,
  ...STATIC_ENTRIES,
  ...LEADER_ENTRIES,
  ...TENET_ENTRIES,
];

export const QUICK_SEARCH_ITEMS: SearchEntry[] = [
  ASSEMBLY_ENTRIES[0],
  ASSEMBLY_ENTRIES[1],
  ASSEMBLY_ENTRIES[2],
  STATIC_ENTRIES.find((e) => e.id === 'page-radio')!,
  STATIC_ENTRIES.find((e) => e.id === 'page-visit')!,
  STATIC_ENTRIES.find((e) => e.id === 'page-give')!,
].filter(Boolean);

export function searchSite(rawQuery: string, limit = 8): SearchEntry[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return QUICK_SEARCH_ITEMS;

  const terms = query.split(/\s+/).filter(Boolean);
  const scored: { entry: SearchEntry; score: number }[] = [];

  for (const entry of SEARCH_INDEX) {
    const titleLower = entry.title.toLowerCase();
    const subtitleLower = entry.subtitle.toLowerCase();
    const combined = `${titleLower} ${subtitleLower} ${entry.category.toLowerCase()} ${entry.keywords}`;

    if (!terms.every((term) => combined.includes(term))) continue;

    let score = 0;
    if (titleLower === query) score += 100;
    else if (titleLower.startsWith(query)) score += 60;
    else if (titleLower.includes(query)) score += 35;

    for (const term of terms) {
      if (titleLower.includes(term)) score += 20;
      if (subtitleLower.includes(term)) score += 8;
    }

    scored.push({ entry, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.entry);
}
