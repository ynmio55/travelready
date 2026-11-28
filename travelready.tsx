import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import {
  Plane,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  MousePointerClick,
  ArrowRight,
  ShieldCheck,
  BookOpen,
  Compass,
  Clock,
  Plus,
  Minus
} from 'lucide-react';
import { GERMANY_DATA_I18N, STEP_SECTIONS_I18N } from './src/data/travelData.js';
import type { MotionValue } from 'framer-motion';

// ============================================================================
// Helper Component: Scroll-Linked Word Item (Avoids variable hook count crash)
// ============================================================================
const RevealWord = ({
  word,
  index,
  total,
  progress
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) => {
  const start = index / total;
  const end = start + 1 / total;
  const opacity = useTransform(progress, [start, end], [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="text-[#111315]">
      {word}
    </motion.span>
  );
};

// ============================================================================
// Helper Component: Flag Image from FlagCDN
// ============================================================================
const FlagImage = ({
  code = 'de',
  alt = 'Germany',
  className = 'w-5 h-3.5 rounded-[2px] object-cover'
}: {
  code?: string;
  alt?: string;
  className?: string;
}) => (
  <img
    src={`https://flagcdn.com/w40/${code.toLowerCase()}.png`}
    srcSet={`https://flagcdn.com/w80/${code.toLowerCase()}.png 2x`}
    alt={alt}
    className={`inline-block shrink-0 ${className}`}
    loading="eager"
  />
);

// ============================================================================
// 1. HERO 3D ANGLED PRIVATE JET RENDER (Photorealistic 3D Cutout PNG)
// ============================================================================
const AirvoirHeroJetSVG = ({
  className = 'w-full h-auto',
  flip = false
}: {
  className?: string;
  flip?: boolean;
}) => (
  <img
    src="/jets/jet-hero.png"
    alt="Luxury 3D Private Jet"
    className={`select-none pointer-events-none object-contain drop-shadow-[0_28px_34px_rgba(2,132,199,0.25)] ${className}`}
    style={{ transform: flip ? 'scaleX(-1)' : undefined }}
    loading="eager"
  />
);

// ============================================================================
// 2. HORIZONTAL TOP-DOWN SILVER PRIVATE JET RENDER (Photorealistic 3D Cutout PNG)
// ============================================================================
const HorizontalTopDownJetSVG = ({ className = 'w-full h-auto' }: { className?: string }) => (
  <img
    src="/jets/jet-topdown.png"
    alt="Top-Down 3D Private Jet"
    className={`select-none pointer-events-none object-contain drop-shadow-[0_26px_32px_rgba(15,23,42,0.16)] ${className}`}
    loading="eager"
  />
);

// Helper: Default date string offset by days
const getOffsetDateStr = (offsetDays: number) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
};

// Helper: Format Localized Date (TH or EN)
const formatDateLocalized = (dateStr: string, lang: 'th' | 'en') => {
  if (!dateStr) return '-';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return '-';
  return d.toLocaleDateString(lang === 'th' ? 'th-TH' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
};

export default function App() {
  // Default language is English ('en') first as requested
  const [lang, setLang] = useState<'th' | 'en'>('en');
  const [activeStep, setActiveStep] = useState<string>('01');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Interactive State 01: Passport Date Checker
  const [departureDate, setDepartureDate] = useState<string>(getOffsetDateStr(30));
  const [returnDate, setReturnDate] = useState<string>(getOffsetDateStr(44));
  const [passportExpiry, setPassportExpiry] = useState<string>(getOffsetDateStr(260));

  // Interactive State 02: Schengen Visa Sticker Inspector & Entry Simulator
  const [activeHotspotId, setActiveHotspotId] = useState<string>('duration');
  const [activeScenarioId, setActiveScenarioId] = useState<string>('single_uk_trap');

  // Interactive State 03: Entry Document Inspector
  const [activeEntryDocId, setActiveEntryDocId] = useState<string>('accommodation');

  // Interactive State 04: Transit Route Simulator
  const [activeTransitRouteId, setActiveTransitRouteId] = useState<string>('route_double_schengen');

  // Scroll refs for Airvoir choreography
  const heroRef = useRef<HTMLDivElement | null>(null);
  const wordRevealRef = useRef<HTMLDivElement | null>(null);
  const horizJetRef = useRef<HTMLDivElement | null>(null);
  const midSkyBannerRef = useRef<HTMLDivElement | null>(null);

  const country = GERMANY_DATA_I18N[lang];
  const stepSections = STEP_SECTIONS_I18N[lang];

  // Global Page Scroll Progress
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 25,
    restDelta: 0.001
  });

  // 1. HERO SECTION SCROLL PARALLAX (00:00)
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  const heroJetX = useTransform(heroScroll, [0, 1], [0, 140]);
  const heroJetY = useTransform(heroScroll, [0, 1], [0, -90]);
  const heroJetScale = useTransform(heroScroll, [0, 1], [1, 1.12]);

  // 2. SCROLL-LINKED WORD-BY-WORD OPACITY REVEAL (00:01)
  const { scrollYProgress: wordScroll } = useScroll({
    target: wordRevealRef,
    offset: ['start 0.82', 'end 0.35']
  });

  // 3. HORIZONTAL TOP-DOWN JET FLY-ACROSS (00:03)
  const { scrollYProgress: horizJetScroll } = useScroll({
    target: horizJetRef,
    offset: ['start end', 'end start']
  });
  const smoothHorizJet = useSpring(horizJetScroll, { stiffness: 90, damping: 24 });
  const horizJetX = useTransform(smoothHorizJet, [0.05, 0.5, 0.95], ['-55%', '0%', '55%']);
  const horizJetScale = useTransform(smoothHorizJet, [0.1, 0.5, 0.9], [0.82, 1.06, 0.85]);

  // 4. MID-PAGE SKY BANNER JET PARALLAX (00:06 - 00:07)
  const { scrollYProgress: midSkyScroll } = useScroll({
    target: midSkyBannerRef,
    offset: ['start end', 'end start']
  });
  const midSkyJetX = useTransform(midSkyScroll, [0, 1], [120, -140]);
  const midSkyJetY = useTransform(midSkyScroll, [0, 1], [40, -50]);

  // Track which of the 4 core sections (01 - 04) is currently in view
  useEffect(() => {
    const handleScroll = () => {
      const triggerLine = window.innerHeight * 0.45;
      for (const sec of stepSections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerLine && rect.bottom >= triggerLine) {
            setActiveStep(sec.number);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [stepSections]);

  // Compute Passport Validity Check Result (Germany / Schengen 3-Month Rule)
  const passportCheck = useMemo(() => {
    const dep = new Date(departureDate);
    const ret = new Date(returnDate);
    const exp = new Date(passportExpiry);

    if (isNaN(dep.getTime()) || isNaN(ret.getTime()) || isNaN(exp.getTime())) {
      return { validInput: false, status: 'invalid', message: country.passport.invalidDatesMsg };
    }

    if (ret < dep) {
      return {
        validInput: false,
        status: 'invalid',
        message: country.passport.returnBeforeDepMsg
      };
    }

    const tripDays = Math.round((ret.getTime() - dep.getTime()) / (1000 * 60 * 60 * 24)) + 1;

    const minRequiredExpiry = new Date(ret);
    minRequiredExpiry.setMonth(minRequiredExpiry.getMonth() + 3);

    const recommendedSixMonths = new Date(dep);
    recommendedSixMonths.setMonth(recommendedSixMonths.getMonth() + 6);

    const daysAfterReturn = Math.round((exp.getTime() - ret.getTime()) / (1000 * 60 * 60 * 24));
    const monthsAfterReturn = +(daysAfterReturn / 30.44).toFixed(1);

    const passesThreeMonthsAfterReturn = exp >= minRequiredExpiry;
    const passesSixMonthsFromDeparture = exp >= recommendedSixMonths;

    return {
      validInput: true,
      tripDays,
      daysAfterReturn,
      monthsAfterReturn,
      minRequiredExpiryStr: minRequiredExpiry.toISOString().split('T')[0],
      passesThreeMonthsAfterReturn,
      passesSixMonthsFromDeparture
    };
  }, [departureDate, returnDate, passportExpiry, country.passport]);

  const activeHotspot =
    country.visa.hotspots.find((h) => h.id === activeHotspotId) || country.visa.hotspots[0];
  const activeScenario =
    country.visa.entryScenarios.find((s) => s.id === activeScenarioId) ||
    country.visa.entryScenarios[0];
  const activeEntryDoc =
    country.entry.documents.find((d) => d.id === activeEntryDocId) || country.entry.documents[0];
  const activeTransitRoute =
    country.transit.routes.find((r) => r.id === activeTransitRouteId) || country.transit.routes[0];

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Exact 00:01 Airvoir scroll-linked word highlight statement
  const revealStatement =
    lang === 'en'
      ? 'Indulge in a transformative approach to Germany travel readiness, where every passport rule, Schengen visa detail, border inspection proof, and transit requirement is tailored to your journey.'
      : 'สัมผัสประสบการณ์การเตรียมความพร้อมก่อนเดินทางไปเยอรมนีรูปแบบใหม่ ที่เปลี่ยนกฎระเบียบหนังสือเดินทาง วีซ่าเชงเก้น การตรวจคนเข้าเมือง และการต่อเครื่องที่ซับซ้อน ให้กลายเป็นสื่ออินเทอร์แอคทีฟที่เข้าใจง่ายด้วยตนเอง';
  const revealWords = revealStatement.split(' ');

  // 00:10 FAQ Accordion items above Finale
  const faqs =
    lang === 'en'
      ? [
          {
            q: 'What is the difference between Visa Expiry (UNTIL) and Duration of Stay?',
            a: 'The FROM...UNTIL dates indicate the calendar window in which your visa can be used, whereas DURATION OF STAY (DAYS) specifies the maximum number of days you can physically stay in the Schengen area within that window.'
          },
          {
            q: 'Do Thai passport holders need a transit visa when connecting in Germany?',
            a: 'If you transit through only ONE airport in Germany (e.g., BKK → FRA → LHR) on a through-ticket and stay inside the International Transit Area (Airside), you do not need a Schengen visa. However, if you transit through TWO or more Schengen airports (e.g., BKK → FRA → MUC → LHR), a Schengen Visa (Type C) is mandatory.'
          }
        ]
      : [
          {
            q: 'วันหมดอายุวีซ่า (UNTIL) ต่างจากจำนวนวันที่อนุญาตให้พำนัก (DURATION OF STAY) อย่างไร?',
            a: 'ช่อง FROM...UNTIL คือกรอบระยะเวลาที่วีซ่ามีผลบังคับใช้ให้เดินทางเข้า-ออกได้ ส่วนช่อง DURATION OF STAY คือจำนวนวันสูงสุดที่คุณสามารถพำนักอยู่ในเขตเชงเก้นได้จริงภายในกรอบเวลานั้น'
          },
          {
            q: 'พาสปอร์ตไทยแวะต่อเครื่องที่เยอรมนี ต้องขอวีซ่าเชงเก้นหรือไม่?',
            a: 'หากแวะเปลี่ยนเครื่องในเยอรมนีเพียง 1 จุดเพื่อบินไปนอกเชงเก้น (เช่น BKK → FRA → LHR) โดยไม่ออกนอกเขต Airside และกระเป๋าเช็กทรู ไม่ต้องขอวีซ่าเชงเก้น แต่หากแวะสนามบินในเชงเก้นตั้งแต่ 2 จุดขึ้นไป (เช่น BKK → FRA → MUC → LHR) บังคับต้องมีวีซ่าเชงเก้น Type C'
          }
        ];

  return (
    <div className="min-h-screen bg-white text-[#111315] selection:bg-[#111315] selection:text-white relative antialiased">
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-[#0284c7] origin-left z-50 no-print"
      />

      {/* ====================================================================
          FLOATING BOTTOM "Back to top ↑" PILL + LEFT CHAT ICON (Matches 00:01-00:10)
      ==================================================================== */}
      <div className="fixed bottom-5 left-6 z-40 hidden sm:flex items-center no-print">
        <button
          onClick={() => scrollToId('section-passport')}
          title="Quick Passport Check"
          className="w-9 h-9 rounded-full bg-[#111315] text-white flex items-center justify-center shadow-lg hover:scale-105 transition cursor-pointer"
        >
          <Plane className="w-4 h-4 rotate-45" />
        </button>
      </div>

      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 no-print pointer-events-none">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="pointer-events-auto flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 shadow-lg shadow-slate-900/10 text-xs font-medium text-slate-700 hover:text-slate-950 hover:scale-105 transition cursor-pointer"
        >
          <span>{lang === 'en' ? 'Back to top' : 'กลับขึ้นด้านบน'}</span>
          <span className="w-6 h-6 rounded-full bg-[#111315] text-white flex items-center justify-center text-[11px]">
            ↑
          </span>
        </button>
      </div>

      {/* ====================================================================
          CLEAN AIRVOIR NAVBAR (00:00: "Airvoir" left, Links center, Button right)
      ==================================================================== */}
      <header className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md bg-white/75 border-b border-slate-200/50 text-[#111315] no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-3">
          {/* Left: Exact Airvoir style geometric brand title */}
          <a
            href="#top"
            className="text-xl font-bold tracking-tight text-[#111315] flex items-center gap-2"
          >
            <span>Airvoir</span>
            <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-full bg-sky-100 text-sky-900 font-semibold">
              Germany
            </span>
          </a>

          {/* Center: Clean Section Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-medium">
            {stepSections.map((sec) => {
              const isActive = activeStep === sec.number;
              return (
                <button
                  key={sec.id}
                  onClick={() => scrollToId(sec.id)}
                  className={`transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#111315] font-bold underline underline-offset-8 decoration-2'
                      : 'text-slate-600 hover:text-[#111315]'
                  }`}
                >
                  {sec.number} {sec.label}
                </button>
              );
            })}
          </nav>

          {/* Right: EN / TH Switcher + Dark Pill Button */}
          <div className="flex items-center gap-2.5">
            {/* EN / TH Language Toggle (EN first!) */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center p-0.5 rounded-full bg-slate-100 border border-slate-200 text-xs"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded-full font-mono text-[11px] transition-all cursor-pointer flex items-center gap-1.5 ${
                  lang === 'en'
                    ? 'bg-[#111315] text-white font-bold shadow-xs'
                    : 'text-slate-600 hover:text-[#111315]'
                }`}
              >
                <FlagImage code="gb" alt="EN" className="w-3.5 h-2.5 rounded-[1.5px]" />
                <span>EN</span>
              </button>
              <button
                type="button"
                onClick={() => setLang('th')}
                className={`px-2.5 py-1 rounded-full font-mono text-[11px] transition-all cursor-pointer flex items-center gap-1.5 ${
                  lang === 'th'
                    ? 'bg-[#111315] text-white font-bold shadow-xs'
                    : 'text-slate-600 hover:text-[#111315]'
                }`}
              >
                <FlagImage code="th" alt="TH" className="w-3.5 h-2.5 rounded-[1.5px]" />
                <span>TH</span>
              </button>
            </div>

            <button
              onClick={() => scrollToId('section-visa')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#111315] text-white text-xs font-semibold hover:bg-slate-800 transition cursor-pointer"
            >
              <FlagImage code="de" alt="DE" className="w-4 h-2.5 rounded-[1.5px]" />
              <span>{lang === 'en' ? 'Visa Decoder' : 'ตรวจวีซ่าเชงเก้น'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* ====================================================================
          SCENE 1 (00:00): "The world is yours." + 3D ANGLED JET + FLOATING BAR
      ==================================================================== */}
      <section
        id="top"
        ref={heroRef}
        className="relative pt-24 pb-16 sm:pt-28 sm:pb-24 overflow-hidden bg-gradient-to-b from-[#439ce3] via-[#92ccf6] to-white no-print"
      >
        {/* Soft Aerial Clouds */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1517483000871-1dbf64a6e1c6?auto=format&fit=crop&w=2000&q=85"
            alt="Sky Clouds"
            className="w-full h-full object-cover object-top opacity-40 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#2b85ce]/25 via-transparent to-white" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          {/* Top Hero Grid: Left Headline ("The world is yours.") + Right 3D Angled Private Jet */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 pt-4 pb-10 sm:py-12">
            <div className="lg:col-span-6 space-y-5 text-left">
              <h1 className="text-5xl sm:text-6xl lg:text-[4.75rem] font-semibold tracking-tight text-[#111315] leading-[1.02]">
                {lang === 'en' ? (
                  <>
                    The world <br />
                    is yours.
                  </>
                ) : (
                  <>
                    The world <br />
                    is yours.
                  </>
                )}
              </h1>

              <p className="text-sm sm:text-base text-slate-800/85 max-w-md leading-relaxed font-medium">
                {lang === 'en'
                  ? 'Personalized Germany travel & document readiness for Thai passport holders.'
                  : 'คู่มือสื่อสารและจำลองข้อกำหนดด้านเอกสารและการเดินทางไปประเทศเยอรมนี สำหรับผู้ถือหนังสือเดินทางไทย'}
              </p>
            </div>

            {/* Right 3D Angled Private Jet */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              <motion.div
                style={{ x: heroJetX, y: heroJetY, scale: heroJetScale }}
                className="w-full max-w-[600px] drop-shadow-2xl"
              >
                <AirvoirHeroJetSVG />
              </motion.div>
            </div>
          </div>

          {/* ================================================================
              FLOATING WHITE PASSPORT & TRIP CHECKER BAR (Exact match to 00:00)
          ================================================================ */}
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xl shadow-sky-950/10 p-6 sm:p-8 relative z-20">
            {/* Top Pills inside Bar (Like "Round trip | One-way | Multi-city" in 00:00) */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-100">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3.5 py-1.5 rounded-full bg-[#111315] text-white text-xs font-semibold">
                  {lang === 'en' ? 'Schengen Short-Stay (Type C)' : 'วีซ่าเชงเก้นระยะสั้น (Type C)'}
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-600 text-xs font-medium">
                  {lang === 'en' ? 'Thai Ordinary Passport' : 'หนังสือเดินทางไทยบุคคลทั่วไป'}
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-600 text-xs font-medium">
                  BKK ✈ Germany (FRA / MUC)
                </span>
              </div>

              <span className="text-xs text-slate-400 font-mono">
                {lang === 'en' ? '3-Month Post-Departure Rule' : 'กฎอายุคงเหลือ ≥ 3 เดือนหลังวันกลับ'}
              </span>
            </div>

            {/* 4-Column Horizontal Bar: 3 Date Inputs + Black Action Button ("Request a flight" style) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
              <div className="lg:col-span-3 space-y-1.5">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {country.passport.input1Label}
                </label>
                <input
                  type="date"
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono text-[#111315] focus:outline-none focus:border-[#111315] transition"
                />
              </div>

              <div className="lg:col-span-3 space-y-1.5">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {country.passport.input2Label}
                </label>
                <input
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono text-[#111315] focus:outline-none focus:border-[#111315] transition"
                />
              </div>

              <div className="lg:col-span-3 space-y-1.5">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#111315]">
                  {country.passport.input3Label}
                </label>
                <input
                  type="date"
                  value={passportExpiry}
                  onChange={(e) => setPassportExpiry(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-slate-50 border-2 border-[#111315] text-sm font-mono text-[#111315] focus:outline-none transition"
                />
              </div>

              <div className="lg:col-span-3">
                <button
                  type="button"
                  onClick={() => scrollToId('section-passport')}
                  className="w-full h-11 px-5 rounded-full bg-[#111315] hover:bg-slate-800 text-white text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer shadow-md"
                >
                  <span>
                    {lang === 'en' ? 'Verify Passport Readiness' : 'ตรวจสอบความพร้อมพาสปอร์ต'}
                  </span>
                </button>
              </div>
            </div>

            {/* Instant Live Result Strip */}
            {passportCheck.validInput && (
              <div
                className={`mt-5 px-4 py-3 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs ${
                  !passportCheck.passesThreeMonthsAfterReturn
                    ? 'bg-rose-50 border-rose-200 text-rose-900'
                    : !passportCheck.passesSixMonthsFromDeparture
                    ? 'bg-amber-50 border-amber-200 text-amber-900'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                }`}
              >
                <div className="flex items-center gap-2 font-semibold">
                  {!passportCheck.passesThreeMonthsAfterReturn ? (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  ) : !passportCheck.passesSixMonthsFromDeparture ? (
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  )}
                  <span>
                    {!passportCheck.passesThreeMonthsAfterReturn
                      ? country.passport.fail3MoTitle
                      : !passportCheck.passesSixMonthsFromDeparture
                      ? country.passport.warn6MoTitle
                      : country.passport.passTitle}
                  </span>
                </div>
                <span className="font-mono text-[11px] opacity-85 shrink-0">
                  {lang === 'en'
                    ? `Trip: ${passportCheck.tripDays} days • Remaining after return: ~${passportCheck.monthsAfterReturn} mo.`
                    : `ระยะทริป ${passportCheck.tripDays} วัน • เหลือหลังวันกลับ ~${passportCheck.monthsAfterReturn} เดือน`}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SCENE 2 (00:01): SCROLL-LINKED WORD-BY-WORD REVEAL
      ==================================================================== */}
      <section ref={wordRevealRef} className="py-24 sm:py-36 px-6 lg:px-12 bg-white no-print">
        <div className="max-w-4xl mx-auto">
          <p className="text-2xl sm:text-4xl lg:text-[2.65rem] font-medium tracking-tight leading-[1.26] flex flex-wrap gap-x-2.5 gap-y-1.5">
            {revealWords.map((word, i) => (
              <RevealWord
                key={`${lang}-${i}`}
                word={word}
                index={i}
                total={revealWords.length}
                progress={wordScroll}
              />
            ))}
          </p>
        </div>
      </section>

      {/* ====================================================================
          SCENE 3 (00:02): 2x2 MINIMAL FEATURE GRID + "Where journeys become unforgettable"
      ==================================================================== */}
      <section className="py-16 sm:py-24 px-6 lg:px-12 bg-white border-t border-slate-100 no-print">
        <div className="max-w-5xl mx-auto space-y-24">
          {/* 2x2 Minimal Icon Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-14">
            <div className="space-y-2">
              <BookOpen className="w-4 h-4 text-slate-400 mb-3" />
              <h3 className="text-sm font-semibold text-[#111315]">
                {lang === 'en'
                  ? '3-month post-departure passport validity.'
                  : 'กฎอายุพาสปอร์ตเหลือไม่น้อยกว่า 3 เดือนหลังวันกลับ'}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                {lang === 'en'
                  ? 'Verify your passport expiry date against your departure from Germany and the 10-year issuance rule.'
                  : 'ตรวจสอบวันหมดอายุหนังสือเดินทางเทียบกับวันเดินทางออกจากเขตเชงเก้น พร้อมกฎอายุเล่มไม่เกิน 10 ปี'}
              </p>
            </div>

            <div className="space-y-2">
              <ShieldCheck className="w-4 h-4 text-slate-400 mb-3" />
              <h3 className="text-sm font-semibold text-[#111315]">
                {lang === 'en'
                  ? 'Visa validity window vs. duration of stay.'
                  : 'แยกความต่างวันหมดอายุวีซ่า vs จำนวนวันพำนักจริง'}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                {lang === 'en'
                  ? 'Decode every field on a Schengen Visa sticker so you never confuse FROM...UNTIL with authorized DAYS.'
                  : 'ฝึกอ่านสติกเกอร์วีซ่าเชงเก้นจำลอง เพื่อไม่ให้สับสนระหว่างกรอบเวลา FROM...UNTIL กับจำนวนวัน DURATION OF STAY'}
              </p>
            </div>

            <div className="space-y-2">
              <Compass className="w-4 h-4 text-slate-400 mb-3" />
              <h3 className="text-sm font-semibold text-[#111315]">
                {lang === 'en'
                  ? 'Bundespolizei border inspection readiness.'
                  : 'เตรียมหลักฐานแสดงต่อตำรวจสหพันธ์เยอรมนีหน้าด่าน'}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                {lang === 'en'
                  ? 'Understand mandatory proofs at Frankfurt and Munich airports, including active hotel bookings and €30,000 insurance.'
                  : 'เรียนรู้เอกสารสำคัญหน้าด่าน ตม. เช่น ใบจองโรงแรมที่ห้ามกดยกเลิกเท และประกันการเดินทางวงเงินขั้นต่ำ 30,000 ยูโร'}
              </p>
            </div>

            <div className="space-y-2">
              <Clock className="w-4 h-4 text-slate-400 mb-3" />
              <h3 className="text-sm font-semibold text-[#111315]">
                {lang === 'en'
                  ? '1-stop vs. 2-stop Schengen transit rules.'
                  : 'จำลองเส้นทางแวะเปลี่ยนเครื่อง (Transit) ในเขตเชงเก้น'}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                {lang === 'en'
                  ? 'See why a single Airside stop requires no visa, while two stops inside Schengen require a Type C visa.'
                  : 'เปรียบเทียบการแวะต่อเครื่องในเยอรมนี 1 จุด กับการแวะ 2 จุดในเชงเก้น (เช่น FRA → MUC) ที่บังคับต้องใช้วีซ่า'}
              </p>
            </div>
          </div>

          {/* Center Statement ("Where journeys become unforgettable") */}
          <div className="text-center space-y-2 pt-4">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-slate-400">
              {lang === 'en' ? 'EXPLORE OUR 4 MODULES' : 'EXPLORE OUR 4 MODULES'}
            </span>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#111315]">
              {lang === 'en'
                ? 'Where journeys become unforgettable'
                : 'ให้ทุกการเดินทางสู่เยอรมนีราบรื่นและมั่นใจ'}
            </h2>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SCENE 4 (00:03 - 00:04): HORIZONTAL TOP-DOWN JET FLY-ACROSS
      ==================================================================== */}
      <section
        ref={horizJetRef}
        className="relative py-12 sm:py-24 overflow-hidden bg-white border-b border-slate-100 no-print"
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center justify-center">
          <motion.div
            style={{ x: horizJetX, scale: horizJetScale }}
            className="w-full max-w-[840px] pointer-events-none"
          >
            <HorizontalTopDownJetSVG />
          </motion.div>

          <p className="text-center text-lg sm:text-2xl font-medium text-[#111315] max-w-xl mt-10 leading-snug">
            {lang === 'en'
              ? 'Discover Germany travel rules redefined. Experience personalized self-verification, every step of the way.'
              : 'สำรวจข้อกำหนดการเดินทางเข้าเยอรมนีในรูปแบบใหม่ ที่ให้คุณทดลองตรวจสอบและเรียนรู้ได้ด้วยตนเองทุกขั้นตอน'}
          </p>
        </div>
      </section>

      {/* ====================================================================
          SCENE 5 (00:05 - 00:06): GIANT NUMBERED CHAPTERS 01, 02, 03, 04
      ==================================================================== */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* ------------------------------------------------------------------
            CHAPTER 01: PASSPORT REQUIREMENTS
        ------------------------------------------------------------------ */}
        <section
          id="section-passport"
          className="py-24 sm:py-32 border-b border-slate-200/80 scroll-mt-16"
        >
          {/* Giant "01" Header Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-baseline mb-14">
            <div className="lg:col-span-3">
              <span className="text-7xl sm:text-8xl lg:text-[7.5rem] font-semibold tracking-tighter text-[#111315] leading-none">
                01
              </span>
            </div>
            <div className="lg:col-span-9 space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
                STEP 01 • PASSPORT REQUIREMENTS
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111315] whitespace-pre-line">
                {country.passport.sectionTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
                {country.passport.sectionIntro}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 divide-y divide-slate-200 border-t border-b border-slate-200">
              {country.passport.specs.map((item) => (
                <div key={item.code} className="py-5 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-400">{item.code}</span>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-[#111315]">
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-[#111315]">{item.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-7 bg-slate-50/70 rounded-3xl border border-slate-200/90 p-6 sm:p-9 space-y-7">
              <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 pb-5">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-sky-700 font-semibold">
                    {country.passport.toolBadge}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#111315] mt-1">
                    {country.passport.toolTitle}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">{country.passport.toolSubtitle}</p>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5 text-[#111315]" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-slate-600">
                    {country.passport.input1Label}
                  </label>
                  <input
                    type="date"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-white border border-slate-200 text-sm font-mono text-[#111315] focus:outline-none focus:border-[#111315]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-slate-600">
                    {country.passport.input2Label}
                  </label>
                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-white border border-slate-200 text-sm font-mono text-[#111315] focus:outline-none focus:border-[#111315]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-[#111315]">
                    {country.passport.input3Label}
                  </label>
                  <input
                    type="date"
                    value={passportExpiry}
                    onChange={(e) => setPassportExpiry(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-white border-2 border-[#111315] text-sm font-mono text-[#111315] focus:outline-none"
                  />
                </div>
              </div>

              {!passportCheck.validInput ? (
                <div className="p-5 rounded-2xl bg-slate-100 border border-slate-300 text-sm text-slate-700">
                  {passportCheck.message}
                </div>
              ) : (
                <div className="space-y-5">
                  <div
                    className={`p-5 rounded-2xl border ${
                      !passportCheck.passesThreeMonthsAfterReturn
                        ? 'bg-rose-50 border-rose-200 text-rose-950'
                        : !passportCheck.passesSixMonthsFromDeparture
                        ? 'bg-amber-50 border-amber-200 text-amber-950'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {!passportCheck.passesThreeMonthsAfterReturn ? (
                        <XCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-600" />
                      ) : !passportCheck.passesSixMonthsFromDeparture ? (
                        <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-amber-600" />
                      ) : (
                        <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600" />
                      )}
                      <div className="space-y-1">
                        <p className="text-sm sm:text-base font-semibold">
                          {!passportCheck.passesThreeMonthsAfterReturn
                            ? country.passport.fail3MoTitle
                            : !passportCheck.passesSixMonthsFromDeparture
                            ? country.passport.warn6MoTitle
                            : country.passport.passTitle}
                        </p>
                        <p className="text-xs sm:text-sm leading-relaxed opacity-85">
                          {lang === 'th' ? (
                            <>
                              นับจากวันเดินทางออกจากเยอรมนี ({formatDateLocalized(returnDate, 'th')})
                              พาสปอร์ตของคุณต้องหมดอายุหลังวันที่{' '}
                              <strong>
                                {formatDateLocalized(passportCheck.minRequiredExpiryStr || '', 'th')}
                              </strong>{' '}
                              เป็นต้นไป (ปัจจุบันพาสปอร์ตเหลืออายุหลังวันกลับประมาณ{' '}
                              <strong>
                                {passportCheck.daysAfterReturn} วัน / ~{passportCheck.monthsAfterReturn}{' '}
                                เดือน
                              </strong>
                              )
                            </>
                          ) : (
                            <>
                              Based on your departure from Germany (
                              {formatDateLocalized(returnDate, 'en')}), your passport must expire on
                              or after{' '}
                              <strong>
                                {formatDateLocalized(passportCheck.minRequiredExpiryStr || '', 'en')}
                              </strong>
                              . Currently, your passport has{' '}
                              <strong>
                                {passportCheck.daysAfterReturn} days (~{passportCheck.monthsAfterReturn}{' '}
                                months)
                              </strong>{' '}
                              remaining after return.
                            </>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-xs">
                    <div className="p-4 rounded-2xl bg-white border border-slate-200/80">
                      <span className="text-[11px] text-slate-400 block">
                        {country.passport.stat1Label}
                      </span>
                      <span className="text-lg font-bold text-[#111315] my-1 block">
                        {passportCheck.tripDays} {country.passport.stat1Unit}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {(passportCheck.tripDays || 0) > 90
                          ? country.passport.stat1Over90
                          : country.passport.stat1Under90}
                      </span>
                    </div>

                    <div className="p-4 rounded-2xl bg-white border border-slate-200/80">
                      <span className="text-[11px] text-slate-400 block">
                        {country.passport.stat2Label}
                      </span>
                      <span className="text-lg font-bold text-[#111315] my-1 block">
                        {passportCheck.passesThreeMonthsAfterReturn
                          ? country.passport.stat2Pass
                          : country.passport.stat2Fail}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {country.passport.stat2NotePrefix}{' '}
                        {formatDateLocalized(passportCheck.minRequiredExpiryStr || '', lang)}
                      </span>
                    </div>

                    <div className="p-4 rounded-2xl bg-white border border-slate-200/80">
                      <span className="text-[11px] text-slate-400 block">
                        {country.passport.stat3Label}
                      </span>
                      <span className="text-lg font-bold text-[#111315] my-1 block">
                        {passportCheck.passesSixMonthsFromDeparture
                          ? country.passport.stat3Pass
                          : country.passport.stat3Warn}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {country.passport.stat3Note}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            CHAPTER 02: VISA REQUIREMENTS & INTERACTIVE STICKER
        ------------------------------------------------------------------ */}
        <section
          id="section-visa"
          className="py-24 sm:py-32 border-b border-slate-200/80 scroll-mt-16"
        >
          {/* Giant "02" Header Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-baseline mb-14">
            <div className="lg:col-span-3">
              <span className="text-7xl sm:text-8xl lg:text-[7.5rem] font-semibold tracking-tighter text-[#111315] leading-none">
                02
              </span>
            </div>
            <div className="lg:col-span-9 space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
                STEP 02 • SCHENGEN VISA (TYPE C) & 90/180-DAY RULE
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111315] whitespace-pre-line">
                {country.visa.sectionTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
                {country.visa.sectionIntro}
              </p>
            </div>
          </div>

          <div className="space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 rounded-3xl bg-gradient-to-br from-[#e8efe7] via-[#f3ede2] to-[#e4ebf0] border border-slate-300 p-6 sm:p-8 relative overflow-hidden shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between border-b border-slate-300/80 pb-3.5 mb-5">
                  <span className="text-xs font-mono font-bold tracking-[0.25em] text-slate-800">
                    VISUM • VISA • SCHENGEN
                  </span>
                  <span className="text-xs font-medium text-slate-700 flex items-center gap-1.5 bg-white/80 px-3 py-1 rounded-full">
                    <MousePointerClick className="w-3.5 h-3.5 text-sky-600" />
                    <span>{country.visa.stickerClickHint}</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 my-auto">
                  <div className="sm:col-span-3 hidden sm:flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-400 bg-white/60 p-4 text-center">
                    <FlagImage code="de" alt="Germany" className="w-8 h-5.5 mb-2.5" />
                    <span className="text-[10px] font-mono uppercase text-slate-500">
                      ISSUED BY
                    </span>
                    <span className="text-xs font-mono font-bold text-[#111315] mt-0.5">
                      GERMANY (D)
                    </span>
                  </div>

                  <div className="sm:col-span-9 space-y-3 font-mono">
                    <button
                      type="button"
                      onClick={() => setActiveHotspotId('type')}
                      className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                        activeHotspotId === 'type'
                          ? 'bg-[#111315] text-white border-[#111315] shadow-md'
                          : 'bg-white/90 hover:bg-white text-[#111315] border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] opacity-75">
                        <span>{country.visa.fieldValidFor}</span>
                        <span>{country.visa.fieldType}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm sm:text-base font-bold mt-1">
                        <span>SCHENGEN STATEN</span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs ${
                            activeHotspotId === 'type'
                              ? 'bg-sky-400 text-slate-950'
                              : 'bg-sky-100 text-sky-900'
                          }`}
                        >
                          TYPE C
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveHotspotId('validity')}
                      className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                        activeHotspotId === 'validity'
                          ? 'bg-[#111315] text-white border-[#111315] shadow-md'
                          : 'bg-white/90 hover:bg-white text-[#111315] border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] opacity-75">
                        <span>{country.visa.fieldFrom}</span>
                        <span>{country.visa.fieldUntil}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm sm:text-base font-bold mt-1">
                        <span>01-12-2026</span>
                        <span>→</span>
                        <span>31-12-2026</span>
                      </div>
                    </button>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveHotspotId('entries')}
                        className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                          activeHotspotId === 'entries'
                            ? 'bg-[#111315] text-white border-[#111315] shadow-md'
                            : 'bg-white/90 hover:bg-white text-[#111315] border-slate-300'
                        }`}
                      >
                        <span className="block text-[10px] opacity-75">
                          {country.visa.fieldEntries}
                        </span>
                        <span className="block text-base font-bold mt-1">01 / MULT</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveHotspotId('duration')}
                        className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                          activeHotspotId === 'duration'
                            ? 'bg-[#111315] text-white border-[#111315] shadow-md'
                            : 'bg-white/90 hover:bg-white text-[#111315] border-slate-300'
                        }`}
                      >
                        <span className="block text-[10px] opacity-75">
                          {country.visa.fieldDuration}
                        </span>
                        <span className="block text-base font-bold mt-1">15 DAYS</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-slate-300 font-mono text-[10px] sm:text-xs tracking-[0.22em] text-slate-500 truncate select-none">
                  VCD&lt;&lt;PASSPORT&lt;HOLDER&lt;&lt;THAILAND&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;
                </div>
              </div>

              <div className="lg:col-span-5 bg-slate-50/80 rounded-3xl border border-slate-200/90 p-7 sm:p-9 flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${lang}-${activeHotspot.id}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-5"
                  >
                    <div className="space-y-2 border-b border-slate-200/90 pb-4">
                      <span className="inline-block text-[11px] font-mono uppercase tracking-[0.16em] text-sky-700 font-semibold">
                        {activeHotspot.problemSolved}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#111315] leading-snug text-balance">
                        {activeHotspot.title}
                      </h3>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed text-pretty">
                      {activeHotspot.explanation}
                    </p>

                    <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 space-y-1.5 shadow-2xs">
                      <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-rose-700 font-bold block">
                        {country.visa.criticalRuleLabel}
                      </span>
                      <p className="text-xs sm:text-sm text-slate-800 leading-relaxed text-pretty">
                        {activeHotspot.warning}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="pt-5 mt-6 border-t border-slate-200/90 grid grid-cols-4 gap-2">
                  {country.visa.hotspots.map((h) => (
                    <button
                      key={h.id}
                      onClick={() => setActiveHotspotId(h.id)}
                      className={`py-2 rounded-full text-[11px] font-mono text-center transition cursor-pointer ${
                        activeHotspotId === h.id
                          ? 'bg-[#111315] text-white font-semibold shadow-2xs'
                          : 'bg-white border border-slate-200 text-slate-600 hover:text-[#111315]'
                      }`}
                    >
                      {h.id.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-slate-50/70 rounded-3xl border border-slate-200/90 p-6 sm:p-9 space-y-6">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-sky-700 font-semibold">
                  {country.visa.scenarioBadge}
                </span>
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#111315] mt-1">
                  {country.visa.scenarioHeading}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {country.visa.entryScenarios.map((scen, i) => (
                  <button
                    key={scen.id}
                    type="button"
                    onClick={() => setActiveScenarioId(scen.id)}
                    className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
                      activeScenarioId === scen.id
                        ? 'bg-[#111315] text-white border-[#111315] shadow-md'
                        : 'bg-white hover:bg-slate-100 text-[#111315] border-slate-200'
                    }`}
                  >
                    <span className="text-[10px] font-mono uppercase tracking-wider opacity-70 block mb-1.5">
                      {country.visa.casePrefix} 0{i + 1}
                    </span>
                    <p className="text-xs sm:text-sm font-medium leading-snug">{scen.title}</p>
                  </button>
                ))}
              </div>

              <div
                className={`p-6 rounded-2xl border ${
                  activeScenario.isAllowed
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-rose-50 border-rose-200 text-rose-950'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 mb-3 border-b border-black/10">
                  <span className="font-mono text-xs sm:text-sm font-bold">
                    {country.visa.routePrefix} {activeScenario.route}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase px-3 py-1 bg-white rounded-full self-start shadow-2xs">
                    {activeScenario.isAllowed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-600" />
                    )}
                    {activeScenario.badge}
                  </span>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed">{activeScenario.reason}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            CHAPTER 03: ENTRY REQUIREMENTS (Immediately above Blue Sky Banner like 00:06)
        ------------------------------------------------------------------ */}
        <section id="section-entry" className="py-24 sm:py-32 scroll-mt-16">
          {/* Giant "03" Header Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-baseline mb-14">
            <div className="lg:col-span-3">
              <span className="text-7xl sm:text-8xl lg:text-[7.5rem] font-semibold tracking-tighter text-[#111315] leading-none">
                03
              </span>
            </div>
            <div className="lg:col-span-9 space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
                STEP 03 • ENTRY REQUIREMENTS & BORDER CONTROL
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111315] whitespace-pre-line">
                {country.entry.sectionTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
                {country.entry.summary}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-4">
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/90">
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                  {country.entry.authorityLabel}
                </span>
                <span className="text-sm font-semibold text-[#111315] mt-1 block">
                  {country.entry.authority}
                </span>
              </div>
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/90">
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                  {country.entry.insuranceLabel}
                </span>
                <span className="text-sm font-semibold text-[#111315] mt-1 block">
                  {country.entry.mandatoryInsurance}
                </span>
              </div>
            </div>

            <div className="lg:col-span-8 bg-slate-50/70 rounded-3xl border border-slate-200/90 p-6 sm:p-9 space-y-6">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-sky-700 font-semibold">
                  {country.entry.toolBadge}
                </span>
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#111315] mt-1">
                  {country.entry.toolTitle}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {country.entry.documents.map((doc) => {
                  const active = doc.id === activeEntryDocId;
                  return (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => setActiveEntryDocId(doc.id)}
                      className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#111315] text-white border-[#111315] shadow-md'
                          : 'bg-white hover:bg-slate-100 text-[#111315] border-slate-200'
                      }`}
                    >
                      <span className="text-[11px] font-mono opacity-65 block">{doc.code}</span>
                      <span className="text-sm font-semibold mt-0.5 block leading-snug">
                        {doc.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${lang}-${activeEntryDoc.id}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-4 pt-2"
                >
                  <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                      {country.entry.stdReqLabel}
                    </span>
                    <p className="text-base font-semibold text-[#111315]">
                      {activeEntryDoc.requirement}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
                      {activeEntryDoc.advice}
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-950 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-bold text-rose-700">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>{country.entry.mistakeLabel}</span>
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed">
                      {activeEntryDoc.commonMistake}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>
      </div>

      {/* ====================================================================
          SCENE 6 (00:06 - 00:07): BLUE-SKY MID-PAGE BANNER WITH 3D JET
          ("Wherever You Need to be, Whenever you are ready")
      ==================================================================== */}
      <section
        ref={midSkyBannerRef}
        className="relative py-24 sm:py-32 overflow-hidden bg-gradient-to-b from-[#2c82c9] via-[#5ca7e4] to-[#b5dcf9] text-white no-print"
      >
        <img
          src="https://images.unsplash.com/photo-1517483000871-1dbf64a6e1c6?auto=format&fit=crop&w=2000&q=85"
          alt="Clouds Banner"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-35 mix-blend-screen pointer-events-none"
        />

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-sm font-bold tracking-tight text-white/90 block">
              Airvoir • Germany
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.06]">
              {lang === 'en' ? (
                <>
                  Wherever You Need <br />
                  to be, <span className="text-white/65">Whenever you fly.</span>
                </>
              ) : (
                <>
                  พร้อมสำหรับทุกด่านตรวจ <br />
                  <span className="text-white/75">และทุกจุดต่อเครื่องในเยอรมนี</span>
                </>
              )}
            </h2>
            <div className="pt-2">
              <button
                onClick={() => scrollToId('section-transit')}
                className="px-6 py-3 rounded-full bg-white text-[#111315] text-xs font-semibold hover:bg-sky-50 transition cursor-pointer shadow-lg"
              >
                {lang === 'en' ? 'Explore 04 Transit Simulator ↓' : 'สำรวจหมวด 04 การต่อเครื่อง ↓'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center">
            <motion.div
              style={{ x: midSkyJetX, y: midSkyJetY }}
              className="w-full max-w-[540px] drop-shadow-2xl"
            >
              <AirvoirHeroJetSVG flip />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SCENE 7: CHAPTER 04 TRANSIT + "Airvoir Customers" (00:08) + 3 PHOTO CARDS (00:09)
      ==================================================================== */}
      <main className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* ------------------------------------------------------------------
            CHAPTER 04: TRANSIT REQUIREMENTS
        ------------------------------------------------------------------ */}
        <section
          id="section-transit"
          className="py-24 sm:py-32 border-b border-slate-200/80 scroll-mt-16"
        >
          {/* Giant "04" Header Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-baseline mb-14">
            <div className="lg:col-span-3">
              <span className="text-7xl sm:text-8xl lg:text-[7.5rem] font-semibold tracking-tighter text-[#111315] leading-none">
                04
              </span>
            </div>
            <div className="lg:col-span-9 space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
                STEP 04 • TRANSIT & CONNECTING FLIGHTS
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111315] whitespace-pre-line">
                {country.transit.sectionTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
                {country.transit.summary}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/90 space-y-3">
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                  {country.transit.keyDistinctionLabel}
                </span>
                <p className="text-xs sm:text-sm text-[#111315] leading-relaxed">
                  {country.transit.keyDistinction1}
                </p>
                <div className="h-[1px] bg-slate-200" />
                <p className="text-xs sm:text-sm text-rose-800 font-medium leading-relaxed">
                  {country.transit.keyDistinction2}
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 bg-slate-50/70 rounded-3xl border border-slate-200/90 p-6 sm:p-9 space-y-6">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-sky-700 font-semibold">
                  {country.transit.toolBadge}
                </span>
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#111315] mt-1">
                  {country.transit.toolTitle}
                </h3>
              </div>

              <div className="space-y-3">
                {country.transit.routes.map((rt) => {
                  const active = rt.id === activeTransitRouteId;
                  return (
                    <button
                      key={rt.id}
                      type="button"
                      onClick={() => setActiveTransitRouteId(rt.id)}
                      className={`w-full p-4 rounded-2xl text-left border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer ${
                        active
                          ? 'bg-[#111315] text-white border-[#111315] shadow-md'
                          : 'bg-white hover:bg-slate-100 text-[#111315] border-slate-200'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold">{rt.label}</p>
                        <p className="text-xs font-mono opacity-75 mt-0.5">{rt.routeCode}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 shrink-0 hidden sm:block opacity-70" />
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${lang}-${activeTransitRoute.id}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-4"
                >
                  <div
                    className={`p-6 rounded-2xl border ${
                      activeTransitRoute.visaRequired
                        ? 'bg-rose-50 border-rose-200 text-rose-950'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      {activeTransitRoute.visaRequired ? (
                        <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
                      ) : (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      )}
                      <span className="text-base sm:text-lg font-bold">
                        {activeTransitRoute.statusText}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed">
                      {activeTransitRoute.explanation}
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-2.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                      {country.transit.conditionsHeading}
                    </span>
                    <ul className="space-y-2 text-xs sm:text-sm text-[#111315]">
                      {activeTransitRoute.conditions.map((cond, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="font-mono text-xs text-slate-400 mt-0.5">
                            0{idx + 1}.
                          </span>
                          <span className="leading-relaxed">{cond}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            SCENE 10 (00:10 Top Half): MINIMAL FAQ ACCORDION ROWS
        ------------------------------------------------------------------ */}
        <section className="py-16 sm:py-24 max-w-4xl mx-auto divide-y divide-slate-200 no-print">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={idx} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-medium text-[#111315]">{faq.q}</span>
                  {isOpen ? (
                    <Minus className="w-4 h-4 text-slate-400 shrink-0" />
                  ) : (
                    <Plus className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mt-3 pr-8">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </section>
      </main>

      {/* ====================================================================
          SCENE 10 (00:10 Bottom Half): "Sit back, we'll coordinate the rest."
      ==================================================================== */}
      <section className="relative py-28 sm:py-36 px-6 lg:px-12 overflow-hidden bg-gradient-to-b from-white via-[#cbe5fa] to-[#74b6ec] text-center no-print">
        <img
          src="https://images.unsplash.com/photo-1517483000871-1dbf64a6e1c6?auto=format&fit=crop&w=2000&q=85"
          alt="Clouds Finale"
          className="absolute inset-0 w-full h-full object-cover object-bottom opacity-35 mix-blend-screen pointer-events-none"
        />

        <div className="max-w-3xl mx-auto relative z-10 space-y-6">
          <h2 className="text-4xl sm:text-6xl font-semibold tracking-tight text-[#111315] leading-[1.06]">
            {lang === 'en' ? (
              <>
                Sit back, we&apos;ll <br />
                coordinate the rest.
              </>
            ) : (
              <>
                เตรียมเอกสารให้พร้อม <br />
                แล้วบินสู่เยอรมนีอย่างมั่นใจ
              </>
            )}
          </h2>

          <p className="text-sm sm:text-base text-slate-800/80 max-w-xl mx-auto leading-relaxed">
            {country.finale.desc}
          </p>

          <div className="pt-2">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="px-7 py-3 rounded-full bg-[#111315] text-white text-xs font-semibold hover:bg-slate-800 transition cursor-pointer shadow-lg"
            >
              {lang === 'en' ? 'Verify Your Trip Dates ↑' : 'กลับไปตรวจสอบวันเดินทาง ↑'}
            </button>
          </div>
        </div>
      </section>

      {/* ====================================================================
          CLEAN EDITORIAL FOOTER
      ==================================================================== */}
      <footer className="bg-white border-t border-slate-200 py-10 px-6 lg:px-12 text-slate-500 text-xs no-print">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-10">
          <p className="max-w-3xl leading-relaxed">
            <strong className="text-[#111315] font-semibold">Disclaimer:</strong>{' '}
            {country.finale.disclaimer}
          </p>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400 shrink-0">
            AIRVOIR • GERMANY EDITION
          </span>
        </div>
      </footer>
    </div>
  );
}
