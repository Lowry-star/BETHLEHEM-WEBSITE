import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import type { PageId } from '../types/routing';
import { CopLogo } from './CopLogo';
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';

interface FooterProps {
  onNavigatePage: (page: PageId, subHash?: string) => void;
}

export function Footer({ onNavigatePage }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B2545] text-white">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-12">
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8" staggerDelay={0.05}>
          {/* Column 1: Brand, District Summary & Social Connect */}
          <StaggerItem className="lg:col-span-4 space-y-5">
            <motion.button
              type="button"
              whileHover={{ x: 2 }}
              onClick={() => onNavigatePage('home')}
              className="inline-flex items-center gap-3.5 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5C451]"
            >
              <CopLogo className="w-14 h-14 transition-transform duration-300 group-hover:scale-105" />
              <span className="font-sans text-lg sm:text-xl font-bold tracking-tight text-white group-hover:text-[#F5C451] transition-colors">
                The Church of Pentecost
              </span>
            </motion.button>

            <p className="text-sm leading-relaxed text-slate-300 max-w-xs">
              The official website of The Church of Pentecost — Bethlehem District (Ashaiman Area):
              events, sermons, ministries, and local assemblies across Greater Accra.
            </p>

            <div className="pt-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400 mb-3">
                Connect
              </p>
              <div className="flex items-center gap-2.5">
                <motion.a
                  whileHover={{ y: -2.5, scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  href="https://web.facebook.com/thecophq"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="The Church of Pentecost on Facebook"
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-slate-200 hover:border-[#F5C451] hover:text-[#F5C451] transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M13.5 22v-8.5h2.8l.4-3.3h-3.2V8.1c0-.95.26-1.6 1.63-1.6h1.74V3.55c-.3-.04-1.33-.13-2.53-.13-2.5 0-4.22 1.53-4.22 4.33v2.45H7.3v3.3h2.82V22h3.38z" />
                  </svg>
                </motion.a>
                <motion.a
                  whileHover={{ y: -2.5, scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  href="https://www.tiktok.com/@thecophq"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="The Church of Pentecost on TikTok"
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-slate-200 hover:border-[#F5C451] hover:text-[#F5C451] transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                </motion.a>
                <motion.a
                  whileHover={{ y: -2.5, scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  href="https://www.youtube.com/@PentTV"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pent TV on YouTube"
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-slate-200 hover:border-[#F5C451] hover:text-[#F5C451] transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4l6.25 3.6-6.25 3.6z" />
                  </svg>
                </motion.a>
                <motion.a
                  whileHover={{ y: -2.5, scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  href="https://www.instagram.com/thecophq/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="The Church of Pentecost on Instagram"
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-slate-200 hover:border-[#F5C451] hover:text-[#F5C451] transition-colors"
                >
                  <svg className="w-4 h-4 stroke-current fill-none" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                  </svg>
                </motion.a>
              </div>
            </div>
          </StaggerItem>

          {/* Column 2: Quick Links */}
          <StaggerItem className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#F5C451] mb-4">
              Quick Links
            </h2>
            <ul className="space-y-3 text-sm text-slate-200">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('home')}
                  className="hover:text-[#F5C451] hover:translate-x-1 transition-all duration-150 cursor-pointer text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('about', 'who-we-are')}
                  className="hover:text-[#F5C451] hover:translate-x-1 transition-all duration-150 cursor-pointer text-left"
                >
                  Who We Are
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('about', 'leadership')}
                  className="hover:text-[#F5C451] hover:translate-x-1 transition-all duration-150 cursor-pointer text-left"
                >
                  Leadership
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('assemblies')}
                  className="hover:text-[#F5C451] hover:translate-x-1 transition-all duration-150 cursor-pointer text-left"
                >
                  Assemblies
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('events')}
                  className="hover:text-[#F5C451] hover:translate-x-1 transition-all duration-150 cursor-pointer text-left"
                >
                  Upcoming Events
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('connect', 'visit')}
                  className="hover:text-[#F5C451] hover:translate-x-1 transition-all duration-150 cursor-pointer text-left"
                >
                  Connect With Us
                </button>
              </li>
            </ul>
          </StaggerItem>

          {/* Column 3: Ministries */}
          <StaggerItem className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#F5C451] mb-4">
              Ministries
            </h2>
            <ul className="space-y-3 text-sm text-slate-200">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('ministries', 'evangelism')}
                  className="hover:text-[#F5C451] hover:translate-x-1 transition-all duration-150 cursor-pointer text-left"
                >
                  Evangelism
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('ministries', 'womens-ministry')}
                  className="hover:text-[#F5C451] hover:translate-x-1 transition-all duration-150 cursor-pointer text-left"
                >
                  Women&rsquo;s Ministry
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('ministries', 'mens-ministry')}
                  className="hover:text-[#F5C451] hover:translate-x-1 transition-all duration-150 cursor-pointer text-left"
                >
                  Men&rsquo;s Ministry (PEMEM)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('ministries', 'youth-pensa')}
                  className="hover:text-[#F5C451] hover:translate-x-1 transition-all duration-150 cursor-pointer text-left"
                >
                  Youth Ministry
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('ministries', 'childrens-ministry')}
                  className="hover:text-[#F5C451] hover:translate-x-1 transition-all duration-150 cursor-pointer text-left"
                >
                  Children&rsquo;s Ministry
                </button>
              </li>
            </ul>
          </StaggerItem>

          {/* Column 4: Resources */}
          <StaggerItem className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#F5C451] mb-4">
              Resources
            </h2>
            <ul className="space-y-3 text-sm text-slate-200">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('media', 'radio')}
                  className="hover:text-[#F5C451] hover:translate-x-1 transition-all duration-150 cursor-pointer text-left"
                >
                  Pent Radio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('media', 'sermons')}
                  className="hover:text-[#F5C451] hover:translate-x-1 transition-all duration-150 cursor-pointer text-left"
                >
                  All Sermons
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('events')}
                  className="hover:text-[#F5C451] hover:translate-x-1 transition-all duration-150 cursor-pointer text-left"
                >
                  Upcoming Events
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('assemblies')}
                  className="hover:text-[#F5C451] hover:translate-x-1 transition-all duration-150 cursor-pointer text-left"
                >
                  Find an Assembly
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('connect', 'visit')}
                  className="hover:text-[#F5C451] hover:translate-x-1 transition-all duration-150 cursor-pointer text-left"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </StaggerItem>

          {/* Column 5: Contact */}
          <StaggerItem className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#F5C451] mb-4">
              Contact
            </h2>
            <ul className="space-y-3.5 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F5C451] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Bethlehem Central, Ashaiman Area, Accra</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F5C451] shrink-0" aria-hidden="true" />
                <a
                  href="mailto:info@copbethlehemdistrict.org"
                  className="hover:text-[#F5C451] transition-colors break-all"
                >
                  info@copbethlehemdistrict.org
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F5C451] shrink-0" aria-hidden="true" />
                <span className="tabular-nums">+233 30 396 0000</span>
              </li>
            </ul>
          </StaggerItem>
        </StaggerGrid>
      </div>

      {/* Bottom Copyright & Back to Top Bar */}
      <Reveal y={10} className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300">
          <p>&copy; 2026 The Church of Pentecost — Bethlehem District. All rights reserved.</p>
          <p>
            Powered by{' '}
            <a
              href="https://cobbaitconsult.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#F5C451] hover:underline"
            >
              COBBA IT CONSULT
            </a>
          </p>
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={scrollToTop}
            className="group inline-flex items-center gap-1.5 font-medium text-slate-200 hover:text-[#F5C451] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </motion.button>
        </div>
      </Reveal>
    </footer>
  );
}
