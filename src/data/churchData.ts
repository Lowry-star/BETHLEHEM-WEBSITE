import pentecostWorshipHero from '../assets/images/pentecost_worship_hero_1797182386631.jpg';
import youthPensaFellowship from '../assets/images/youth_pensa_fellowship_1797182387144.jpg';
import ministryFellowship from '../assets/images/ministry_fellowship_1797181996229.jpg';
import ministryChoir from '../assets/images/ministry_choir_1797181998714.jpg';
import leaderDistrictPastor from '../assets/images/leader_district_pastor_1797279332667.jpg';
import leaderPastorsWife from '../assets/images/leader_pastors_wife_1797279332593.jpg';
import leaderDistrictSecretary from '../assets/images/leader_district_secretary_1797279330991.jpg';
import leaderFinancialSecretary from '../assets/images/leader_financial_secretary_1797279332834.jpg';
import leaderWomensLeader from '../assets/images/leader_womens_leader_1797279334337.jpg';
import type { MinistrySubPage } from '../types/routing';

export const CHURCH_MEDIA = {
  pentecostWorshipHero,
  youthPensaFellowship,
  ministryFellowship,
  ministryChoir,
  leaderDistrictPastor,
  leaderPastorsWife,
  leaderDistrictSecretary,
  leaderFinancialSecretary,
  leaderWomensLeader,
};

export type AssemblyArea =
  | 'All Assemblies'
  | 'Bethlehem Central'
  | 'Freetown'
  | 'Golf City'
  | 'English'
  | 'Peniel';

export interface AssemblyBranch {
  id: string;
  name: string;
  area: Exclude<AssemblyArea, 'All Assemblies'>;
  address: string;
  digitalAddress: string;
  sundayTime: string;
  midweekTime: string;
  presidingOfficer: string;
}

export interface AreaOverview {
  area: AssemblyArea;
  title: string;
  overseer: string;
  summary: string;
}

export const AREA_OVERVIEWS: Record<AssemblyArea, AreaOverview> = {
  'All Assemblies': {
    area: 'All Assemblies',
    title: 'All Bethlehem District Assemblies',
    overseer: 'Bethlehem District Presbytery · Ashaiman Area',
    summary:
      'Discover all five local assemblies in Bethlehem District under the Ashaiman Area: Bethlehem Central, Freetown, Golf City, English, and Peniel.',
  },
  'Bethlehem Central': {
    area: 'Bethlehem Central',
    title: 'Bethlehem Central Assembly',
    overseer: 'District Minister & Central Presbytery',
    summary:
      'The district headquarters and central sanctuary of Bethlehem District, hosting Sunday worship services, midweek teaching, and district-wide prayer clinics.',
  },
  'Freetown': {
    area: 'Freetown',
    title: 'Freetown Assembly',
    overseer: 'Presiding Elder & Freetown Presbytery',
    summary:
      'A welcoming local congregation serving households across the Freetown enclave with passionate Sunday worship, Friday revival nights, and personal evangelism.',
  },
  'Golf City': {
    area: 'Golf City',
    title: 'Golf City Assembly',
    overseer: 'Presiding Elder & Golf City Presbytery',
    summary:
      'Serving residential families and professionals in Golf City with vibrant Word exposition, discipleship home cells, and active children’s and youth ministries.',
  },
  'English': {
    area: 'English',
    title: 'Bethlehem English Assembly',
    overseer: 'Presiding Elder & English Assembly Presbytery',
    summary:
      'An English-medium worship congregation in Bethlehem District equipping young adults, families, and professionals in Scripture, worship, and marketplace witness.',
  },
  'Peniel': {
    area: 'Peniel',
    title: 'Peniel Assembly',
    overseer: 'Presiding Elder & Peniel Presbytery',
    summary:
      'A prayer-driven assembly committed to earnest intercession, biblical holiness, family fellowship, and compassionate community outreach across Bethlehem District.',
  },
};

export const ASSEMBLIES: AssemblyBranch[] = [
  {
    id: 'assembly-bethlehem-central',
    name: 'Bethlehem Central Assembly',
    area: 'Bethlehem Central',
    address: 'District Central Sanctuary, Bethlehem, Ashaiman Area, Greater Accra',
    digitalAddress: 'GK-0184-2790',
    sundayTime: '7:30 AM – 10:30 AM',
    midweekTime: 'Wed 6:30 PM · Teaching & Prayer',
    presidingOfficer: 'District Minister & Central Presbytery',
  },
  {
    id: 'assembly-freetown',
    name: 'Freetown Assembly',
    area: 'Freetown',
    address: 'Freetown Community, Bethlehem Enclave, Ashaiman Area, Greater Accra',
    digitalAddress: 'GK-0201-3345',
    sundayTime: '8:00 AM – 11:00 AM',
    midweekTime: 'Fri 6:30 PM · Revival & Intercession',
    presidingOfficer: 'Presiding Elder & Freetown Presbytery',
  },
  {
    id: 'assembly-golf-city',
    name: 'Golf City Assembly',
    area: 'Golf City',
    address: 'Golf City Enclave, Tema–Ashaiman Sector, Greater Accra',
    digitalAddress: 'GK-0175-1180',
    sundayTime: '8:30 AM – 11:00 AM',
    midweekTime: 'Thu 6:30 PM · Home Cell Fellowships',
    presidingOfficer: 'Presiding Elder & Golf City Presbytery',
  },
  {
    id: 'assembly-english',
    name: 'English Assembly',
    area: 'English',
    address: 'Bethlehem English Sanctuary, Ashaiman Area, Greater Accra',
    digitalAddress: 'GK-0184-2812',
    sundayTime: '9:30 AM – 12:00 PM',
    midweekTime: 'Fri 6:30 PM · Word & Youth Encounter',
    presidingOfficer: 'Presiding Elder & English Presbytery',
  },
  {
    id: 'assembly-peniel',
    name: 'Peniel Assembly',
    area: 'Peniel',
    address: 'Peniel Sector, Bethlehem District, Ashaiman Area, Greater Accra',
    digitalAddress: 'GK-0192-4410',
    sundayTime: '8:00 AM – 10:30 AM',
    midweekTime: 'Wed 6:30 PM · Bible Study & Prayer',
    presidingOfficer: 'Presiding Elder & Peniel Presbytery',
  },
];

export interface Sermon {
  id: string;
  title: string;
  series: 'Possessing the Nations' | 'Prayer Clinics' | 'Pentecost Foundations';
  scripture: string;
  speaker: string;
  date: string;
  durationMinutes: number;
  durationSeconds: number;
  summary: string;
  passageText: string;
  reflectionQuestions: string[];
}

export const SERMONS: Sermon[] = [
  {
    id: 'sermon-possessing-nations',
    title: 'Unleashing the Whole Church to Transform Society',
    series: 'Possessing the Nations',
    scripture: 'Matthew 5:13–16 · Acts 1:8',
    speaker: 'Bethlehem District Pastorate',
    date: 'December 8, 2026',
    durationMinutes: 44,
    durationSeconds: 2640,
    summary:
      'Under Vision 2028 of The Church of Pentecost, every member in Bethlehem District is called to carry Christlike integrity, prayerfulness, and compassionate witness into workplaces, markets, and schools across Ashaiman and Greater Accra.',
    passageText:
      '“You are the light of the world. A town built on a hill cannot be hidden... In the same way, let your light shine before others, that they may see your good deeds and glorify your Father in heaven.” — Matthew 5:14, 16',
    reflectionQuestions: [
      'Which neighbourhood, shop, school, or civic space in Bethlehem and Tema has God placed you to influence this week?',
      'How does integrity in daily business reinforce our spoken witness about Christ?',
      'What practical community clean-up or welfare visit can your home cell organize this month?',
    ],
  },
  {
    id: 'sermon-prayer-clinic',
    title: 'Prevailing Prayer & Spiritual Vigilance in Our Gates',
    series: 'Prayer Clinics',
    scripture: 'Ephesians 6:10–18',
    speaker: 'Ashaiman Area Teaching Team',
    date: 'December 1, 2026',
    durationMinutes: 36,
    durationSeconds: 2160,
    summary:
      'Scripture-anchored intercession for families, youth, and peace across Bethlehem Central, Freetown, Golf City, English, and Peniel assemblies.',
    passageText:
      '“And pray in the Spirit on all occasions with all kinds of prayers and requests. With this in mind, be alert and always keep on praying for all the Lord’s people.” — Ephesians 6:18',
    reflectionQuestions: [
      'How can your family establish a consistent dawn devotion and evening altar?',
      'Which neighbours or fellow members in Bethlehem District need your faithful intercession this week?',
    ],
  },
  {
    id: 'sermon-pentecost-fire',
    title: 'Holy Spirit Empowerment & Character in Daily Life',
    series: 'Pentecost Foundations',
    scripture: 'Acts 2:1–17 · Galatians 5:22–25',
    speaker: 'District Presbytery & Elders',
    date: 'November 24, 2026',
    durationMinutes: 39,
    durationSeconds: 2340,
    summary:
      'Rooted in our Four-Square Gospel heritage—Jesus as Saviour, Healer, Baptiser in the Holy Spirit, and Soon-Coming King—joining spiritual gifts with the fruit of holiness.',
    passageText:
      '“Since we live by the Spirit, let us keep in step with the Spirit.” — Galatians 5:25',
    reflectionQuestions: [
      'Where do you sense the Holy Spirit calling you to deeper humility, purity, and boldness?',
      'How do the gifts of the Spirit build up unity across our five local assemblies?',
    ],
  },
  {
    id: 'sermon-youth-courage',
    title: 'Equipped Youth & Campus Witnesses for Vision 2028',
    series: 'Possessing the Nations',
    scripture: 'Daniel 1:8–20 · 1 Timothy 4:12',
    speaker: 'District Youth & PENSA Desk',
    date: 'November 17, 2026',
    durationMinutes: 34,
    durationSeconds: 2040,
    summary:
      'Empowering apprentices, senior high students, university PENSA members, and young professionals in Ashaiman Area to stand firm in biblical truth and excellence.',
    passageText:
      '“Don’t let anyone look down on you because you are young, but set an example for the believers in speech, in conduct, in love, in faith and in purity.” — 1 Timothy 4:12',
    reflectionQuestions: [
      'What pressures do young believers face at school, work, or in vocational trades today?',
      'How can our Youth Ministry mentor teenagers into servant leadership?',
    ],
  },
];

export const RADIO_SCHEDULE = [
  { time: '05:00 – 06:00', show: 'Dawn Devotions & Early Morning Manna', host: 'Bethlehem District Pastorate' },
  { time: '08:00 – 11:00', show: 'Pentecostal Praises & Choral Worship', host: 'District Music & Choir Desk' },
  { time: '12:00 – 13:30', show: 'Midday Prayer Clinic & Intercession', host: 'District Prayer Ministry' },
  { time: '16:00 – 18:00', show: 'Youth, Apprentices & PENSA Voices', host: 'District Youth Committee' },
  { time: '19:30 – 21:00', show: 'Evening Scripture Exposition (Twi & English)', host: 'Ashaiman Area Teaching Desk' },
];

export interface PentecostSong {
  id: string;
  number: string;
  title: string;
  category: string;
  keySignature: string;
  lyrics: string;
}

export const PENTECOST_SONGS: PentecostSong[] = [
  {
    id: 'song-1',
    number: 'COP 01',
    title: 'Spirit of the Living God, Fall Afresh',
    category: 'Invocation & Pentecostal Fire',
    keySignature: 'Key of F · 4/4',
    lyrics:
      'Spirit of the living God, fall afresh on us today;\nMelt us, mould us, fill us, use us as we gather here to pray.\nSend Your fire upon our altars, make our witness bold and true,\nTill the nations see Your glory in the daily work we do.',
  },
  {
    id: 'song-2',
    number: 'COP 18',
    title: 'Onyame Tumfo (Almighty God of Pentecost)',
    category: 'Worship & Sovereignty',
    keySignature: 'Key of G · 4/4',
    lyrics:
      'Onyame Tumfo, yɛbɔ W’abodin, wo na wowɔ tumi nyinaa;\nAlmighty Father, we exalt Your name across every land and shore.\nFrom Bethlehem unto the ends of the earth, let Your living waters flow,\nFor Jesus reigns as Saviour, Healer, Baptiser, and Soon-Coming King.',
  },
  {
    id: 'song-3',
    number: 'COP 42',
    title: 'Great Is Thy Faithfulness Across Generations',
    category: 'Covenant & Thanksgiving',
    keySignature: 'Key of D · 3/4',
    lyrics:
      'Through changing seasons and faithful years, Your steadfast mercies never fail;\nOur fathers prayed upon their knees, and by Your Spirit we prevail.\nMorning by morning new mercies we see; all we have needed Your hand has supplied,\nGreat is Your faithfulness, Lord, unto us—forever our anchor and guide.',
  },
];

export interface MinistryItem {
  id: MinistrySubPage;
  number: string;
  name: string;
  subGroup?: string;
  schedule: string;
  leader: string;
  leaderRole: string;
  email: string;
  scope: string;
  image?: string;
  imageAlt?: string;
  description: string;
  pillars: string[];
}

export const MINISTRIES: MinistryItem[] = [
  {
    id: 'evangelism',
    number: '01',
    name: 'Evangelism Ministry',
    schedule: 'Saturdays · 6:30 AM Dawn Witness & Afternoon Outreach',
    leader: 'District Evangelism Committee',
    leaderRole: 'Evangelism Ministry Leader · Bethlehem District',
    email: 'evangelism@copbethlehemdistrict.org',
    scope: 'All Bethlehem District Assemblies',
    image: ministryFellowship,
    imageAlt: 'Community outreach and fellowship hosted by Evangelism Ministry',
    description:
      'Coordinates house-to-house witnessing, open-air Gospel campaigns across Bethlehem Central, Freetown, and Golf City, alongside rural missionary support and new convert follow-up.',
    pillars: [
      'Weekly personal evangelism across Bethlehem, Freetown, and Golf City',
      'New convert foundation classes and water baptism preparation',
      'Hospital, prison, and Ashaiman Area rural missions support',
    ],
  },
  {
    id: 'womens-ministry',
    number: '02',
    name: 'Women’s Ministry & Virtuous Ladies',
    subGroup: 'Includes Virtuous Ladies Fellowship',
    schedule: 'Mondays · 6:00 PM Weekly Meetings Across Assemblies',
    leader: 'District Women’s Executive Committee',
    leaderRole: 'Women’s Ministry Leader · Bethlehem District',
    email: 'women@copbethlehemdistrict.org',
    scope: 'Women & Virtuous Ladies',
    image: ministryFellowship,
    imageAlt: 'Women gathering in warm Christian fellowship',
    description:
      'Mobilizing, mentoring, and equipping mothers, traders, professionals, and Virtuous Ladies for godly motherhood, vocational enterprise, intercession, and community care.',
    pillars: [
      'Weekly Monday evening prayer, Scripture study, and practical home training',
      'Virtuous Ladies mentorship circles for young women and single mothers',
      'Widows care, maternal welfare visits, and small-business skill workshops',
    ],
  },
  {
    id: 'mens-ministry',
    number: '03',
    name: 'Men Ministry (PEMEM)',
    subGroup: 'Pentecost Men’s Movement',
    schedule: 'Tuesdays · 6:30 PM & Monthly District Gatherings',
    leader: 'District PEMEM Executive Committee',
    leaderRole: 'Men Ministry (PEMEM) Leader · Bethlehem District',
    email: 'pemem@copbethlehemdistrict.org',
    scope: 'Pentecost Men’s Movement',
    image: pentecostWorshipHero,
    imageAlt: 'Congregation worshipping together inside the sanctuary',
    description:
      'Equipping men across Bethlehem District—under the Pentecost Men’s Movement (PEMEM)—to model servant leadership, family priesthood, workplace ethics, and civic responsibility.',
    pillars: [
      'Fatherhood, covenant marriage, and Christian entrepreneurship seminars',
      'Men’s intercessory prayer watches and church facility stewardship',
      'Apprentice mentorship and civic clean-up initiatives in Ashaiman Area',
    ],
  },
  {
    id: 'youth-pensa',
    number: '04',
    name: 'Youth Ministry',
    subGroup: 'Teens & Young Adults Fellowship',
    schedule: 'Fridays · 6:30 PM Youth Night & District Gatherings',
    leader: 'District Youth Committee',
    leaderRole: 'Youth Ministry Leader · Bethlehem District',
    email: 'youth@copbethlehemdistrict.org',
    scope: 'Teens & Young Adults',
    image: youthPensaFellowship,
    imageAlt: 'Young adults and PENSA students studying Scripture together',
    description:
      'Discipling teenagers, vocational apprentices, SHS students, and tertiary PENSA associates across Bethlehem District to live pure, purposeful, Spirit-filled lives.',
    pillars: [
      'Dynamic Friday Youth services across Bethlehem Central, Freetown, Golf City, English & Peniel',
      'PENSA holiday camps, academic career guidance, and skill clinics',
      'Youth choir, brass, media, and creative arts training',
    ],
  },
  {
    id: 'childrens-ministry',
    number: '05',
    name: 'Children’s Ministry',
    schedule: 'Sundays · 7:30 AM – 10:30 AM Across All 5 Assemblies',
    leader: 'District Children’s Ministry Teachers',
    leaderRole: 'Children’s Ministry Leader · Bethlehem District',
    email: 'children@copbethlehemdistrict.org',
    scope: 'Ages 3–12',
    image: ministryChoir,
    imageAlt: 'Choir and children ministry scripture song resources',
    description:
      'Nurturing children in every local assembly across Bethlehem District through age-graded Bible stories, Scripture memorisation, children’s choreography, and godly character formation.',
    pillars: [
      'Age-graded Sunday School classes (Ages 3–5, 6–9, and 10–12)',
      'Trained, vetted district children’s workers and teachers',
      'Annual Children’s Day celebrations and Vacation Bible Schools',
    ],
  },
  {
    id: 'media-ministry',
    number: '06',
    name: 'Media Ministry',
    subGroup: 'Audio-Visual, Livestream & Creative Communications',
    schedule: 'Sundays & Midweek Services · Sound, Projection & Livestream Teams',
    leader: 'District Media & Communications Desk',
    leaderRole: 'Media Ministry Leader · Bethlehem District',
    email: 'media@copbethlehemdistrict.org',
    scope: 'Audio, Video, Photography & Digital Outreach',
    image: pentecostWorshipHero,
    imageAlt: 'Sanctuary worship and live media production across Bethlehem District',
    description:
      'Amplifying the Gospel and supporting Spirit-filled worship across Bethlehem District through crisp sanctuary sound engineering, lyrics projection, photography, livestreaming, and digital outreach across all five local assemblies.',
    pillars: [
      'Live sound engineering, Scripture and hymn projection, and sanctuary media production',
      'Sermon recording, photography, livestreaming, and Pent Radio broadcast support',
      'Hands-on technical and digital communications training for youth and assembly volunteers',
    ],
  },
];

export type EventCategory = 'All' | 'Conferences' | 'Worship' | 'Outreach';

export interface ChurchEvent {
  id: string;
  month: string;
  day: string;
  year: string;
  isoStart: string;
  isoEnd: string;
  title: string;
  category: Exclude<EventCategory, 'All'>;
  time: string;
  location: string;
  description: string;
}

export const UPCOMING_EVENTS: ChurchEvent[] = [
  {
    id: 'ev-prayer-clinic',
    month: 'DEC',
    day: '18',
    year: '2026',
    isoStart: '20261218T200000',
    isoEnd: '20261219T040000',
    title: 'District Half-Night Prayer Clinic & Revival',
    category: 'Worship',
    time: '8:00 PM – 12:30 AM (GMT)',
    location: 'Bethlehem Central Assembly, Ashaiman Area',
    description:
      'A combined evening of corporate intercession, prophetic praise, and the preaching of the Word bringing together all five assemblies in Bethlehem District.',
  },
  {
    id: 'ev-community-hamper',
    month: 'DEC',
    day: '20',
    year: '2026',
    isoStart: '20261220T083000',
    isoEnd: '20261220T140000',
    title: 'PENTSOS Christmas Care & Community Evangelism',
    category: 'Outreach',
    time: '8:30 AM – 2:00 PM (GMT)',
    location: 'Bethlehem Central, Freetown & Golf City',
    description:
      'Our Evangelism, Women’s, and PEMEM teams share food items with aged members, widows, and vulnerable households alongside open-air Gospel witness.',
  },
  {
    id: 'ev-watchnight',
    month: 'DEC',
    day: '31',
    year: '2026',
    isoStart: '20261231T203000',
    isoEnd: '20270101T003000',
    title: '31st December Watchnight Crossover Service',
    category: 'Worship',
    time: '8:30 PM – 12:30 AM (GMT)',
    location: 'All 5 Bethlehem District Assemblies',
    description:
      'Join families across Bethlehem Central, Freetown, Golf City, English, and Peniel for thanksgiving, testimonies, and midnight covenant prayer into 2027.',
  },
  {
    id: 'ev-pensa-summit',
    month: 'JAN',
    day: '16',
    year: '2027',
    isoStart: '20270116T090000',
    isoEnd: '20270116T153000',
    title: 'Bethlehem District Youth & PENSA Power Clinic',
    category: 'Conferences',
    time: '9:00 AM – 3:30 PM (GMT)',
    location: 'English Assembly & Bethlehem Central Sanctuary',
    description:
      'Equipping teenagers, apprentices, and tertiary PENSA members with Vision 2028 teaching, career mentorship, and worship empowerment.',
  },
  {
    id: 'ev-area-easter-conv',
    month: 'MAR',
    day: '26',
    year: '2027',
    isoStart: '20270326T083000',
    isoEnd: '20270328T170000',
    title: 'Ashaiman Area Easter Convention & Communion',
    category: 'Conferences',
    time: 'Fri 8:30 AM – Sun 5:00 PM (GMT)',
    location: 'Ashaiman Area Convention Zone & Bethlehem Central',
    description:
      'Annual three-day Easter gathering celebrating the cross and resurrection of Christ with Spirit-filled preaching, Holy Communion, and water baptism.',
  },
  {
    id: 'ev-health-clinic',
    month: 'FEB',
    day: '06',
    year: '2027',
    isoStart: '20270206T080000',
    isoEnd: '20270206T140000',
    title: 'Free Community Health Screening & Blood Drive',
    category: 'Outreach',
    time: '8:00 AM – 2:00 PM (GMT)',
    location: 'Bethlehem Central & Golf City Forecourts',
    description:
      'District PENTSOS medical outreach offering complimentary blood pressure, malaria, and wellness checks alongside pastoral care for neighbours.',
  },
];

export interface Leader {
  id: string;
  name: string;
  role: string;
  bio: string;
  email: string;
  phone: string;
  office: string;
  hours: string;
  portrait: string;
}

export const LEADERSHIP: Leader[] = [
  {
    id: 'leader-district-pastor',
    name: 'Pastor Emmanuel Osei-Mensah',
    role: 'District Pastor',
    bio: 'Provides overall spiritual, pastoral, and Vision 2028 oversight across Bethlehem Central, Freetown, Golf City, English, and Peniel assemblies.',
    email: 'pastor@copbethlehemdistrict.org',
    phone: '+233 (0) 30 396 0000',
    office: 'Bethlehem Central Assembly, Ashaiman Area',
    hours: 'Tue – Fri, 8:30 AM – 4:30 PM (GMT)',
    portrait: leaderDistrictPastor,
  },
  {
    id: 'leader-pastors-wife',
    name: 'Mrs. Grace Osei-Mensah',
    role: 'District Pastor’s Wife',
    bio: 'Supports ministerial hospitality, family counselling, Women’s Ministry fellowship, and pastoral care across all five assemblies.',
    email: 'info@copbethlehemdistrict.org',
    phone: '+233 (0) 30 396 0000',
    office: 'Bethlehem Central Assembly, Ashaiman Area',
    hours: 'Tue – Fri, 9:00 AM – 4:00 PM (GMT)',
    portrait: leaderPastorsWife,
  },
  {
    id: 'leader-district-secretary',
    name: 'Elder Kwame Boateng',
    role: 'District Secretary',
    bio: 'Coordinates district records, Presbytery correspondence, assembly schedules, and administrative communications across Bethlehem District.',
    email: 'secretary@copbethlehemdistrict.org',
    phone: '+233 (0) 30 396 0000',
    office: 'District Secretariat, Bethlehem Central',
    hours: 'Tue – Fri, 8:30 AM – 4:30 PM (GMT)',
    portrait: leaderDistrictSecretary,
  },
  {
    id: 'leader-financial-secretary',
    name: 'Elder Samuel Asante',
    role: 'District Financial Secretary',
    bio: 'Oversees district financial stewardship, tithes and offerings accounting, and transparent reporting across all local assemblies.',
    email: 'finance@copbethlehemdistrict.org',
    phone: '+233 (0) 30 396 0000',
    office: 'District Finance Desk, Bethlehem Central',
    hours: 'Tue – Fri, 8:30 AM – 4:30 PM (GMT)',
    portrait: leaderFinancialSecretary,
  },
  {
    id: 'leader-womens-leader',
    name: 'Deaconess Abena Mensah',
    role: 'District Women’s Leader',
    bio: 'Leads Women’s Ministry programmes, Monday evening fellowships, mentorship, and community care across Bethlehem District.',
    email: 'women@copbethlehemdistrict.org',
    phone: '+233 (0) 30 396 0000',
    office: 'Women’s Ministry Desk, Bethlehem Central',
    hours: 'Mondays 6:00 PM & District Office Hours',
    portrait: leaderWomensLeader,
  },
];

export const TENETS_OF_FAITH = [
  {
    number: '01',
    title: 'The Bible',
    summary:
      'We believe in the divine inspiration, infallibility, and supreme authority of the Old and New Testaments in all matters of Christian faith and conduct.',
  },
  {
    number: '02',
    title: 'The One True God',
    summary:
      'We believe in the existence of the One True God, Elohim, Maker of the whole universe; infinitely perfect, eternally existing in three Persons: Father, Son, and Holy Spirit.',
  },
  {
    number: '03',
    title: 'Man’s Fall & Redemption',
    summary:
      'We believe that all humanity fell through transgression and is in need of spiritual regeneration and redemption through the Lord Jesus Christ.',
  },
  {
    number: '04',
    title: 'Salvation',
    summary:
      'We believe that salvation is received through sincere repentance toward God and saving faith in the Lord Jesus Christ, apart from human merit.',
  },
  {
    number: '05',
    title: 'Water Baptism',
    summary:
      'We practice water baptism by full immersion for believers who have reached an age of accountability (typically from 13 years); infants are dedicated to the Lord rather than baptised.',
  },
  {
    number: '06',
    title: 'The Lord’s Supper',
    summary:
      'We celebrate Holy Communion with bread and wine as an ordinance commanded by Christ for believers walking in fellowship with God and the Church.',
  },
  {
    number: '07',
    title: 'Baptism, Gifts & Fruit of the Holy Spirit',
    summary:
      'We believe in the baptism of the Holy Spirit with the initial evidence of speaking in tongues, alongside the continuous operation of spiritual gifts and the fruit of the Spirit.',
  },
  {
    number: '08',
    title: 'Divine Healing',
    summary:
      'We believe healing is provided through Christ’s atonement in answer to the prayer of faith, while affirming responsible care from qualified medical practitioners.',
  },
  {
    number: '09',
    title: 'Tithes & Offerings',
    summary:
      'We believe in scriptural, cheerful stewardship through tithes and freewill offerings to sustain local ministry, charity, and global missions.',
  },
  {
    number: '10',
    title: 'The Second Coming & Next Life',
    summary:
      'We believe in the literal, personal return of Jesus Christ, the resurrection of the saved to eternal life, and the final judgment.',
  },
  {
    number: '11',
    title: 'Marriage & Family Life',
    summary:
      'We believe marriage is ordained by God as a lifelong, exclusive covenant between one man and one woman for mutual support and godly family stewardship.',
  },
];

export const CORE_VALUES = [
  'Evangelism — Carrying the Good News to every street in Bethlehem District and across the nations.',
  'Discipleship — Grounding believers in the Four-Square Gospel, holiness, righteousness, and daily Scripture.',
  'Intensive Prayer & Pentecostal Worship — Upholding vibrant Spirit-led prayer clinics, worship, and spiritual gifts.',
  'Ministry Excellence — Offering our finest discipline, hospitality, and order across every local assembly.',
  'Church Culture & Integrity — Practicing self-supporting stewardship, moral discipline, and respect for spiritual authority.',
];

export const CHURCH_HISTORY = [
  {
    year: '1937',
    title: 'Rev. James McKeown & Gold Coast Revival',
    detail:
      'Irish missionary Pastor James McKeown arrived in Asamankese in March 1937, partnering with fervent Ghanaian prayer believers to ignite an indigenous Pentecostal movement.',
  },
  {
    year: '1962',
    title: 'Incorporation as The Church of Pentecost',
    detail:
      'On August 1, 1962, following decades of faithful mission growth across Ghana, the church officially adopted the name The Church of Pentecost in Accra.',
  },
  {
    year: '2000s–Present',
    title: 'Ashaiman Area & Bethlehem District Growth',
    detail:
      'Community growth across the Ashaiman–Tema corridor birthed Bethlehem District under the Ashaiman Area, uniting Bethlehem Central, Freetown, Golf City, English, and Peniel assemblies.',
  },
  {
    year: '2023–2028',
    title: 'Vision 2028: Possessing the Nations',
    detail:
      'Unleashing every ministry—Evangelism, Women, PEMEM Men, Youth & PENSA, Children, and PENTSOS—to transform Greater Accra communities with the values of God’s Kingdom.',
  },
];
