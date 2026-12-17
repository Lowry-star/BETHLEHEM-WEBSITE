import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ASSEMBLIES } from '../data/churchData';
import type { ConnectSubPage } from '../types/routing';
import { EASE_OUT_EXPO, Reveal, SPRING_SNAPPY } from './MotionPrimitives';
import { PageBanner } from './PageBanner';

interface ConnectPageProps {
  subPage: ConnectSubPage;
  onSelectSubPage: (sub: ConnectSubPage) => void;
  prefilledMinistry: string;
  selectedAssembly: string;
  onAssemblyChange: (assemblyName: string) => void;
  onNavigateHome: () => void;
}

interface VisitSubmission {
  name: string;
  email: string;
  assembly: string;
  service: string;
  notes: string;
  submittedAt: string;
}

const CONNECT_META: Record<
  ConnectSubPage,
  { label: string; title: string; description: string }
> = {
  visit: {
    label: 'Plan a Visit',
    title: 'Worship With Us in Bethlehem District.',
    description:
      'Choose a local assembly—Bethlehem Central, Freetown, Golf City, English, or Peniel—so our welcome stewards can greet you.',
  },
  prayer: {
    label: 'Prayer Request',
    title: 'Share a Confidential Prayer Intention.',
    description:
      'Our District Pastorate and intercessory prayer teams stand with you in faith during Wednesday Prayer Clinics and dawn devotions.',
  },
  give: {
    label: 'Tithes & Offering',
    title: 'Tithes, Offerings & Missions Stewardship.',
    description:
      'Support local assemblies, Ashaiman Area missions, PENTSOS health clinics, and Youth & PENSA ministry in Ghana Cedis (GHS).',
  },
};

export function ConnectPage({
  subPage,
  onSelectSubPage,
  prefilledMinistry,
  selectedAssembly,
  onAssemblyChange,
  onNavigateHome,
}: ConnectPageProps) {
  const [visitName, setVisitName] = useState('');
  const [visitEmail, setVisitEmail] = useState('');
  const [visitService, setVisitService] = useState('Sunday First Service — Twi (7:30 AM)');
  const [visitNotes, setVisitNotes] = useState('');
  const [visitError, setVisitError] = useState('');
  const [savedVisit, setSavedVisit] = useState<VisitSubmission | null>(() => {
    try {
      const raw = localStorage.getItem('cop_bethlehem_visit_rsvp');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [prayerName, setPrayerName] = useState('');
  const [prayerAnonymous, setPrayerAnonymous] = useState(false);
  const [prayerVisibility, setPrayerVisibility] = useState<'ministers' | 'intercessors'>('ministers');
  const [prayerText, setPrayerText] = useState('');
  const [prayerError, setPrayerError] = useState('');
  const [prayerSent, setPrayerSent] = useState(false);

  const [giveFrequency, setGiveFrequency] = useState<'once' | 'monthly'>('once');
  const [giveAmount, setGiveAmount] = useState<number>(100);
  const [customAmount, setCustomAmount] = useState('');
  const [giveFund, setGiveFund] = useState('Tithes & General Offering');
  const [giveDonorEmail, setGiveDonorEmail] = useState('');
  const [giveError, setGiveError] = useState('');
  const [giveReceipt, setGiveReceipt] = useState<{ amount: number; frequency: string; fund: string } | null>(null);

  useEffect(() => {
    if (prefilledMinistry) {
      setVisitNotes(`Interested in connecting with ${prefilledMinistry}.`);
      setSavedVisit(null);
    }
  }, [prefilledMinistry]);

  useEffect(() => {
    if (selectedAssembly) {
      setSavedVisit(null);
    }
  }, [selectedAssembly]);

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const handleVisitSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!visitName.trim()) {
      setVisitError('Please enter your name so the assembly welcome team can greet you.');
      return;
    }
    if (!validateEmail(visitEmail)) {
      setVisitError('Please provide a valid email address for directions and service times.');
      return;
    }
    setVisitError('');
    const record: VisitSubmission = {
      name: visitName.trim(),
      email: visitEmail.trim(),
      assembly: selectedAssembly || ASSEMBLIES[0].name,
      service: visitService,
      notes: visitNotes.trim(),
      submittedAt: new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    setSavedVisit(record);
    try {
      localStorage.setItem('cop_bethlehem_visit_rsvp', JSON.stringify(record));
    } catch {
      // Ignore storage errors
    }
  };

  const handlePrayerSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!prayerText.trim() || prayerText.trim().length < 6) {
      setPrayerError('Please enter a brief prayer intention so our pastorate can pray with you.');
      return;
    }
    setPrayerError('');
    setPrayerSent(true);
    setPrayerText('');
  };

  const effectiveAmount = customAmount.trim() ? Number(customAmount) : giveAmount;

  const handleGiveSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!effectiveAmount || Number.isNaN(effectiveAmount) || effectiveAmount < 5) {
      setGiveError('Please enter an amount of at least ₵5.');
      return;
    }
    if (!validateEmail(giveDonorEmail)) {
      setGiveError('Please provide an email address for your stewardship receipt.');
      return;
    }
    setGiveError('');
    setGiveReceipt({
      amount: effectiveAmount,
      frequency: giveFrequency === 'once' ? 'One-Time Offering' : 'Monthly Tithe / Covenant Seed',
      fund: giveFund,
    });
  };

  const meta = CONNECT_META[subPage];

  return (
    <div>
      <PageBanner
        kicker="Connect & Stewardship"
        title={meta.title}
        description={meta.description}
        parentBreadcrumb={{
          label: 'Connect',
          onClick: () => onSelectSubPage('visit'),
        }}
        breadcrumbCurrent={meta.label}
        onNavigateHome={onNavigateHome}
      />

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Dedicated Form Surface */}
          <Reveal className="lg:col-span-8 bg-[#F8FAFC] border border-slate-200 rounded p-6 sm:p-8">
            {subPage === 'visit' && (
              <AnimatePresence mode="wait">
                {savedVisit ? (
                  <motion.div
                    key="visit-confirmed"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                    className="space-y-4"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-[#0B2545] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <h2 className="text-2xl font-semibold text-[#0B2545]">
                          We look forward to welcoming you, {savedVisit.name}.
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          Your visit note for{' '}
                          <span className="font-semibold text-[#0B2545]">{savedVisit.assembly}</span>{' '}
                          ({savedVisit.service}) has been saved. Our assembly stewards will greet
                          you warmly at the main doors.
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
                      <span>Confirmation recorded for {savedVisit.email} · {savedVisit.submittedAt}</span>
                      <button
                        type="button"
                        onClick={() => setSavedVisit(null)}
                        className="font-semibold text-[#0B2545] hover:underline cursor-pointer"
                      >
                        Update Visit Details
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="visit-form"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                    onSubmit={handleVisitSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div>
                      <h2 className="text-2xl font-semibold text-[#0B2545]">
                        Visit a Bethlehem District Assembly
                      </h2>
                      <p className="mt-1 text-sm text-slate-600">
                        Select your preferred local assembly in Bethlehem District so our ushers and
                        stewards can welcome you personally.
                      </p>
                    </div>

                    {visitError && (
                      <p role="alert" className="text-sm font-medium text-[#9A3412] bg-white border border-[#9A3412]/30 rounded px-4 py-2.5">
                        {visitError}
                      </p>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="visit-name" className="block text-xs font-semibold text-[#0B2545] mb-1.5">
                          Full Name
                        </label>
                        <input
                          id="visit-name"
                          type="text"
                          value={visitName}
                          onChange={(e) => setVisitName(e.target.value)}
                          placeholder="Kwame Boateng"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded text-[#0B2545] focus:outline-none focus:border-[#0B2545]"
                        />
                      </div>

                      <div>
                        <label htmlFor="visit-email" className="block text-xs font-semibold text-[#0B2545] mb-1.5">
                          Email Address
                        </label>
                        <input
                          id="visit-email"
                          type="email"
                          value={visitEmail}
                          onChange={(e) => setVisitEmail(e.target.value)}
                          placeholder="kwame@example.com"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded text-[#0B2545] focus:outline-none focus:border-[#0B2545]"
                        />
                      </div>

                      <div>
                        <label htmlFor="visit-assembly" className="block text-xs font-semibold text-[#0B2545] mb-1.5">
                          Local Assembly
                        </label>
                        <select
                          id="visit-assembly"
                          value={selectedAssembly}
                          onChange={(e) => onAssemblyChange(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded text-[#0B2545] focus:outline-none focus:border-[#0B2545]"
                        >
                          {ASSEMBLIES.map((branch) => (
                            <option key={branch.id} value={branch.name}>
                              {branch.name} ({branch.area})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="visit-service" className="block text-xs font-semibold text-[#0B2545] mb-1.5">
                          Service Time
                        </label>
                        <select
                          id="visit-service"
                          value={visitService}
                          onChange={(e) => setVisitService(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded text-[#0B2545] focus:outline-none focus:border-[#0B2545]"
                        >
                          <option value="Sunday First Service — Twi (7:30 AM)">Sunday First Service — Twi (7:30 AM)</option>
                          <option value="Sunday Second Service — English & Youth (10:00 AM)">Sunday Second Service — English &amp; Youth (10:00 AM)</option>
                          <option value="Wednesday Teaching & Prayer Clinic (6:30 PM)">Wednesday Teaching &amp; Prayer Clinic (6:30 PM)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="visit-notes" className="block text-xs font-semibold text-[#0B2545] mb-1.5">
                        Ministry Interest or Family Notes (Optional)
                      </label>
                      <textarea
                        id="visit-notes"
                        rows={3}
                        value={visitNotes}
                        onChange={(e) => setVisitNotes(e.target.value)}
                        placeholder="Let us know if you are visiting with children, new to the Bethlehem/Golf City area, or joining a ministry."
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded text-[#0B2545] focus:outline-none focus:border-[#0B2545]"
                      />
                    </div>

                    <motion.button
                      type="submit"
                      whileTap={{ scale: 0.97 }}
                      className="px-6 py-3 text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#13315C] rounded transition-colors cursor-pointer"
                    >
                      Confirm Sunday Visit
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            )}

            {subPage === 'prayer' && (
              <AnimatePresence mode="wait">
                {prayerSent ? (
                  <motion.div
                    key="prayer-sent"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                    className="space-y-4"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-[#0B2545] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <h2 className="text-2xl font-semibold text-[#0B2545]">
                          Your prayer request has been received.
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          Our District Pastorate and intercessors lift every request before the Lord
                          during dawn prayers and Wednesday Prayer Clinics.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPrayerSent(false)}
                      className="text-xs font-semibold text-[#0B2545] hover:underline cursor-pointer"
                    >
                      Submit Another Prayer Intention
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="prayer-form"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                    onSubmit={handlePrayerSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div>
                      <h2 className="text-2xl font-semibold text-[#0B2545]">
                        Share a Prayer Request
                      </h2>
                      <p className="mt-1 text-sm text-slate-600">
                        We believe in the power of prevailing prayer. Every request is held in
                        pastoral trust.
                      </p>
                    </div>

                    {prayerError && (
                      <p role="alert" className="text-sm font-medium text-[#9A3412] bg-white border border-[#9A3412]/30 rounded px-4 py-2.5">
                        {prayerError}
                      </p>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-end">
                      <div>
                        <label htmlFor="prayer-name" className="block text-xs font-semibold text-[#0B2545] mb-1.5">
                          Your Name
                        </label>
                        <input
                          id="prayer-name"
                          type="text"
                          disabled={prayerAnonymous}
                          value={prayerAnonymous ? 'Anonymous Member' : prayerName}
                          onChange={(e) => setPrayerName(e.target.value)}
                          placeholder="Optional"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded text-[#0B2545] disabled:opacity-60 focus:outline-none focus:border-[#0B2545]"
                        />
                      </div>

                      <div className="flex items-center gap-6 pb-2">
                        <label className="inline-flex items-center gap-2 text-sm text-[#0B2545] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={prayerAnonymous}
                            onChange={(e) => setPrayerAnonymous(e.target.checked)}
                            className="accent-[#0B2545] w-4 h-4"
                          />
                          <span>Keep anonymous</span>
                        </label>
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-[#0B2545] mb-2">
                        Prayer Visibility
                      </span>
                      <div className="flex flex-wrap gap-4">
                        <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                          <input
                            type="radio"
                            name="prayer-visibility"
                            checked={prayerVisibility === 'ministers'}
                            onChange={() => setPrayerVisibility('ministers')}
                            className="accent-[#0B2545]"
                          />
                          <span>District Minister only (Confidential)</span>
                        </label>
                        <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                          <input
                            type="radio"
                            name="prayer-visibility"
                            checked={prayerVisibility === 'intercessors'}
                            onChange={() => setPrayerVisibility('intercessors')}
                            className="accent-[#0B2545]"
                          />
                          <span>Pastorate &amp; District Prayer Team</span>
                        </label>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="prayer-text" className="block text-xs font-semibold text-[#0B2545] mb-1.5">
                        Prayer Intention
                      </label>
                      <textarea
                        id="prayer-text"
                        rows={4}
                        value={prayerText}
                        onChange={(e) => setPrayerText(e.target.value)}
                        placeholder="Share how our pastorate and prayer warriors can stand with you..."
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded text-[#0B2545] focus:outline-none focus:border-[#0B2545]"
                      />
                    </div>

                    <motion.button
                      type="submit"
                      whileTap={{ scale: 0.97 }}
                      className="px-6 py-3 text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#13315C] rounded transition-colors cursor-pointer"
                    >
                      Send Prayer Request
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            )}

            {subPage === 'give' && (
              <AnimatePresence mode="wait">
                {giveReceipt ? (
                  <motion.div
                    key="give-receipt"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                    className="space-y-4"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-[#0B2545] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <h2 className="text-2xl font-semibold text-[#0B2545]">
                          Thank you for your faithful stewardship.
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          Your contribution of{' '}
                          <span className="font-semibold tabular-nums text-[#0B2545]">
                            GHS ₵{giveReceipt.amount}
                          </span>{' '}
                          ({giveReceipt.frequency} · {giveReceipt.fund}) has been logged. Connect your
                          official COP Bethlehem District MTN MoMo / Paystack / Hubtel merchant link
                          here before uploading to cPanel.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setGiveReceipt(null)}
                      className="text-xs font-semibold text-[#0B2545] hover:underline cursor-pointer"
                    >
                      Record Another Contribution
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="give-form"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                    onSubmit={handleGiveSubmit}
                    noValidate
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="text-2xl font-semibold text-[#0B2545]">
                        Tithes, Offerings &amp; Missions Giving
                      </h2>
                      <p className="mt-1 text-sm text-slate-600">
                        Honour the Lord with your substance to advance Bethlehem District church
                        building projects, PENTSOS outreach, and Ashaiman Area missions.
                      </p>
                    </div>

                    {giveError && (
                      <p role="alert" className="text-sm font-medium text-[#9A3412] bg-white border border-[#9A3412]/30 rounded px-4 py-2.5">
                        {giveError}
                      </p>
                    )}

                    <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded">
                      <button
                        type="button"
                        onClick={() => setGiveFrequency('once')}
                        className={`relative px-4 py-1.5 text-xs font-medium rounded-sm cursor-pointer transition-colors ${
                          giveFrequency === 'once'
                            ? 'text-[#0B2545] font-semibold'
                            : 'text-slate-600 hover:text-[#0B2545]'
                        }`}
                      >
                        {giveFrequency === 'once' && (
                          <motion.span
                            layoutId="give-frequency-pill"
                            transition={SPRING_SNAPPY}
                            className="absolute inset-0 bg-white rounded-sm shadow-xs"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">One-Time Offering</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setGiveFrequency('monthly')}
                        className={`relative px-4 py-1.5 text-xs font-medium rounded-sm cursor-pointer transition-colors ${
                          giveFrequency === 'monthly'
                            ? 'text-[#0B2545] font-semibold'
                            : 'text-slate-600 hover:text-[#0B2545]'
                        }`}
                      >
                        {giveFrequency === 'monthly' && (
                          <motion.span
                            layoutId="give-frequency-pill"
                            transition={SPRING_SNAPPY}
                            className="absolute inset-0 bg-white rounded-sm shadow-xs"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">Monthly Tithe</span>
                      </button>
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-[#0B2545] mb-2">
                        Select Amount (Ghana Cedis · GHS ₵)
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                        {[50, 100, 250, 500].map((amt) => {
                          const selected = !customAmount && giveAmount === amt;
                          return (
                            <motion.button
                              key={amt}
                              type="button"
                              whileHover={{ y: -1.5 }}
                              whileTap={{ scale: 0.96 }}
                              onClick={() => {
                                setGiveAmount(amt);
                                setCustomAmount('');
                              }}
                              className={`py-2.5 text-sm font-semibold rounded border tabular-nums cursor-pointer transition-all duration-150 ${
                                selected
                                  ? 'bg-[#0B2545] text-white border-[#0B2545] shadow-xs'
                                  : 'bg-white text-[#0B2545] border-slate-300 hover:border-[#0B2545]'
                              }`}
                            >
                              ₵{amt}
                            </motion.button>
                          );
                        })}
                        <input
                          type="number"
                          min={5}
                          value={customAmount}
                          onChange={(e) => setCustomAmount(e.target.value)}
                          placeholder="Other ₵"
                          aria-label="Custom gift amount in Ghana Cedis"
                          className="px-3 py-2.5 text-sm bg-white border border-slate-300 rounded text-[#0B2545] tabular-nums focus:outline-none focus:border-[#0B2545]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="give-fund" className="block text-xs font-semibold text-[#0B2545] mb-1.5">
                          Designation
                        </label>
                        <select
                          id="give-fund"
                          value={giveFund}
                          onChange={(e) => setGiveFund(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded text-[#0B2545] focus:outline-none focus:border-[#0B2545]"
                        >
                          <option value="Tithes & General Offering">Tithes &amp; General Offering</option>
                          <option value="Bethlehem District Missions & Building Fund">Bethlehem District Missions &amp; Building Fund</option>
                          <option value="Youth & PENSA Ministry">Youth &amp; PENSA Ministry</option>
                          <option value="PENTSOS Welfare & Medical Outreach">PENTSOS Welfare &amp; Medical Outreach</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="give-email" className="block text-xs font-semibold text-[#0B2545] mb-1.5">
                          Stewardship Receipt Email
                        </label>
                        <input
                          id="give-email"
                          type="email"
                          value={giveDonorEmail}
                          onChange={(e) => setGiveDonorEmail(e.target.value)}
                          placeholder="member@example.com"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded text-[#0B2545] focus:outline-none focus:border-[#0B2545]"
                        />
                      </div>
                    </div>

                    <motion.button
                      type="submit"
                      whileTap={{ scale: 0.97 }}
                      className="px-6 py-3 text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#13315C] rounded transition-colors cursor-pointer tabular-nums"
                    >
                      Record {giveFrequency === 'monthly' ? 'Monthly ' : ''}Gift (GHS ₵{effectiveAmount || 0})
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            )}
          </Reveal>

          {/* Right Column: District Office Contact Card */}
          <Reveal delay={0.1} className="lg:col-span-4 bg-[#0B2545] text-white rounded p-6 sm:p-8 space-y-5">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#F5C451] font-semibold">
                Bethlehem District Office
              </p>
              <h3 className="mt-2 text-xl font-semibold text-white">Ashaiman Area · Inquiries</h3>
            </div>

            <div className="space-y-4 text-sm text-slate-200">
              <p className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#F5C451] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Bethlehem Central Assembly, Ashaiman Area, Greater Accra, Ghana (GK-0184-2790)</span>
              </p>
              <p className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#F5C451] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="tabular-nums">Tuesday – Friday, 8:30 AM – 4:30 PM (GMT)</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#F5C451] shrink-0" aria-hidden="true" />
                <span className="tabular-nums">+233 (0) 30 396 0000</span>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#F5C451] shrink-0" aria-hidden="true" />
                <a href="mailto:info@copbethlehemdistrict.org" className="hover:text-[#F5C451]">
                  info@copbethlehemdistrict.org
                </a>
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
