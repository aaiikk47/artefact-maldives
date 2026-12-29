import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import DecryptedText from './components/DecryptedText/DecryptedText';
import { CommissionBriefBuilder } from './components/CommissionBriefBuilder';
import { Icons8Icon } from './components/Icons8Icon';
import {
  ARTEFACT_INFO,
  ARTEFACT_PROJECTS,
  STUDIO_DISCIPLINES,
  STUDIO_STAGES,
  type WorkFilter,
} from './data/artefact';

const EASE = [0.16, 1, 0.3, 1] as const;
const FILTERS: WorkFilter[] = ['All', 'Residential', 'Hospitality', 'Interiors'];

const HERO_PLATES = [
  {
    id: 'evening-rose',
    label: 'Evening Rose',
    location: 'AA Rasdhoo · 6-Storey Boutique Hotel',
    image: '/images/evening-rose.jpg',
    alt: 'Evening Rose 6-storey illuminated hotel architecture at twilight by Artefact',
  },
  {
    id: 'lot-10986',
    label: 'Lot 10986',
    location: 'Hulhumalé Phase 1 · 6-Storey Solar Residence',
    image: '/images/hulhumale-lot-10986.jpg',
    alt: 'Hulhumalé Lot 10986 corner residential tower designed by Artefact',
  },
  {
    id: 'narugis-villa',
    label: 'Narugis Villa',
    location: 'Maldives · Contemporary Courtyard Residence',
    image: '/images/narugis-villa.jpg',
    alt: 'Narugis Villa modern louvred residence designed by Artefact',
  },
] as const;

export function App() {
  const [heroIdx, setHeroIdx] = useState<number>(0);
  const [filter, setFilter] = useState<WorkFilter>('All');
  const [activeProjectId, setActiveProjectId] = useState<string>(ARTEFACT_PROJECTS[0].id);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const activeHeroPlate = HERO_PLATES[heroIdx] ?? HERO_PLATES[0];

  useEffect(() => {
    const onScroll = () => {
      const vh = window.innerHeight || 900;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const visibleProjects = useMemo(
    () => (filter === 'All' ? ARTEFACT_PROJECTS : ARTEFACT_PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  const activeProject = useMemo(
    () => visibleProjects.find((p) => p.id === activeProjectId) ?? visibleProjects[0],
    [visibleProjects, activeProjectId]
  );

  return (
    <div className="min-h-[100svh] bg-[var(--bg)] text-[var(--ink)]">
      <div
        aria-hidden="true"
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* MONUMENTAL FULL-BLEED ARCHITECTURAL HERO (100svh Desktop & Mobile) */}
      <section
        id="top"
        aria-label="Artefact architectural studio hero"
        className="relative min-h-[100svh] w-full overflow-hidden bg-[var(--bg)] text-[var(--ink)]"
      >
        {HERO_PLATES.map((plate, idx) => (
          <img
            key={plate.id}
            src={plate.image}
            alt={plate.alt}
            width={1024}
            height={576}
            className="absolute inset-0 h-full w-full scale-[1.2] object-cover object-[68%_78%] transition-opacity duration-700"
            style={{ opacity: idx === heroIdx ? 1 : 0 }}
          />
        ))}
        <div aria-hidden="true" className="artefact-hero-scrim pointer-events-none absolute inset-0" />

        {/* Overlay Studio Header */}
        <header className="relative z-30 w-full px-5 pt-5 pb-4 md:px-8">
          <nav
            aria-label="Primary navigation"
            className="mx-auto flex max-w-[1400px] items-center justify-between gap-4"
          >
            <a
              href="#top"
              className="whitespace-nowrap text-[length:var(--step-body)] font-bold uppercase tracking-[0.06em] text-[var(--ink)]"
            >
              ARTEFACT
            </a>

            <div className="flex items-center gap-4 sm:gap-7">
              <a href="#archive" className="nav-link text-[length:var(--step-small)] font-medium text-[var(--ink)]">
                Archive
              </a>
              <a
                href="#services"
                className="nav-link hidden sm:inline text-[length:var(--step-small)] font-medium text-[var(--ink)]"
              >
                Disciplines
              </a>
              <a
                href="#practice"
                className="nav-link hidden sm:inline text-[length:var(--step-small)] font-medium text-[var(--ink)]"
              >
                Practice
              </a>
              <a
                href="#commission"
                className="btn-gold inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap bg-[var(--accent)] px-4 text-[length:var(--step-small)] font-bold text-[var(--accent-ink)]"
              >
                <Icons8Icon name="compass" color="111110" size={16} />
                Start a brief
              </a>
            </div>
          </nav>
        </header>

        {/* Bottom Architectural Titleblock Composition */}
        <div className="relative z-20 mx-auto flex min-h-[calc(100svh-5rem)] max-w-[1400px] flex-col justify-end px-5 pt-16 pb-8 md:px-8 md:pb-12">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1
                aria-label="Artefact"
                className="text-[clamp(3.3rem,8vw,7rem)] font-bold leading-[0.88] tracking-[-0.035em] text-[var(--ink)]"
              >
                <DecryptedText
                  text="Artefact"
                  animateOn="view"
                  revealDirection="start"
                  sequential={true}
                  speed={35}
                  className="text-[var(--ink)]"
                  encryptedClassName="text-[var(--accent)]"
                />
              </h1>
              <p className="mt-5 max-w-[44ch] text-[length:var(--step-lead)] leading-[1.35] text-[var(--ink)]">
                Maldivian architecture, interior design, and 3D visualization studio practising in
                Malé since 2014.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <a
                  href="#commission"
                  className="btn-gold inline-flex h-13 w-full items-center justify-center gap-2 bg-[var(--accent)] px-6 text-[length:var(--step-body)] font-bold text-[var(--accent-ink)] sm:w-auto"
                >
                  <Icons8Icon name="blueprint" color="111110" size={18} />
                  Commission a project
                  <ArrowDownRight className="h-4 w-4" />
                </a>
                <a
                  href="#archive"
                  className="inline-flex h-13 w-full items-center justify-center bg-[var(--surface)] px-6 text-[length:var(--step-small)] font-semibold text-[var(--ink)] hover:bg-[var(--surface-elevated)] sm:w-auto"
                >
                  Explore 13 plates
                </a>
              </div>
            </div>

            {/* Right Architectural Titleblock & Live Plate Switcher */}
            <div className="lg:col-span-5">
              <div className="bg-[var(--bg)]/88 p-5">
                <div className="grid grid-cols-2 gap-4 text-[length:var(--step-small)]">
                  <div>
                    <p className="font-semibold text-[var(--ink)]">{ARTEFACT_INFO.principal}</p>
                    <p className="mt-1 text-[var(--muted)]">Principal Architect · Est. 2014</p>
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--ink)]">Buruzu Magu, Malé</p>
                    <p className="mt-1 text-[var(--muted)] tabular-nums">{ARTEFACT_INFO.rating}</p>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="text-sm font-semibold text-[var(--accent)]">
                    {activeHeroPlate.location}
                  </p>
                  <div className="mt-2.5 grid grid-cols-3 gap-2" role="group" aria-label="Switch featured architecture plate">
                    {HERO_PLATES.map((plate, idx) => (
                      <button
                        key={plate.id}
                        type="button"
                        onClick={() => setHeroIdx(idx)}
                        aria-pressed={idx === heroIdx}
                        className={`cursor-pointer whitespace-nowrap px-2 py-2 text-center text-sm font-semibold ${
                          idx === heroIdx
                            ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                            : 'bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-elevated)]'
                        }`}
                      >
                        {plate.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main>
        {/* SECTION 1 — Contact Sheet Architectural Archive */}
        <section
          id="archive"
          aria-labelledby="archive-heading"
          className="w-full px-5 py-20 md:px-8 md:py-28"
        >
          <div className="mx-auto max-w-[1400px]">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2
                id="archive-heading"
                className="text-[length:var(--step-head)] font-bold tracking-[-0.028em] text-[var(--ink)]"
              >
                Selected works archive
              </h2>
              <p className="text-[length:var(--step-small)] text-[var(--muted)] tabular-nums">
                Showing {visibleProjects.length} architectural plates · Click any frame to inspect
              </p>
            </div>

            {/* Filter Bar for Contact Sheet */}
            <div className="mt-7 flex flex-wrap items-center gap-2">
              {FILTERS.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setFilter(cat);
                      const nextList =
                        cat === 'All'
                          ? ARTEFACT_PROJECTS
                          : ARTEFACT_PROJECTS.filter((p) => p.category === cat);
                      if (nextList[0]) setActiveProjectId(nextList[0].id);
                    }}
                    aria-pressed={active}
                    className={`cursor-pointer px-4 py-2 text-[length:var(--step-small)] font-semibold ${
                      active
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                        : 'bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-elevated)]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Active Enlarged Contact-Sheet Plate */}
            <div className="mt-5 grid grid-cols-1 overflow-hidden bg-[var(--surface)] lg:grid-cols-12">
              <div className="aspect-[16/10] overflow-hidden bg-[var(--surface-elevated)] lg:col-span-8">
                <img
                  key={activeProject.id}
                  src={activeProject.image}
                  alt={activeProject.alt}
                  width={1100}
                  height={680}
                  className="plate-drift h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-4">
                <div>
                  <h2 className="text-[length:var(--step-head)] font-bold leading-[1.02] text-[var(--ink)]">
                    {activeProject.title}
                  </h2>
                  <p className="mt-3 text-[length:var(--step-small)] font-semibold text-[var(--accent)]">
                    {activeProject.location} · {activeProject.scale}
                  </p>
                  <p className="mt-5 text-[length:var(--step-body)] text-[var(--ink)]">
                    {activeProject.summary}
                  </p>
                </div>

                <a
                  href="#commission"
                  className="mt-8 inline-flex h-12 items-center justify-center bg-[var(--surface-elevated)] px-5 text-[length:var(--step-small)] font-semibold text-[var(--ink)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                >
                  Request a similar study
                </a>
              </div>
            </div>

            {/* Contact Sheet Thumbnail Strip — Dense Edge-to-Edge Archive */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7">
              {visibleProjects.map((project) => {
                const active = project.id === activeProject.id;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setActiveProjectId(project.id)}
                    aria-pressed={active}
                    className={`group cursor-pointer p-1.5 text-left ${
                      active
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                        : 'bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-elevated)]'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--bg)]">
                      <img
                        src={project.image}
                        alt={project.alt}
                        width={400}
                        height={300}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <span className="mt-2 block line-clamp-2 leading-snug text-[length:var(--step-small)] font-semibold">
                      {project.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 1: FEATURES — One-Size Name Columns (11 Full-Cycle Disciplines) */}
        <section
          id="services"
          aria-labelledby="services-heading"
          className="w-full bg-[var(--surface)] px-5 py-20 md:px-8 md:py-28"
        >
          <div className="mx-auto max-w-[1400px]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <motion.h2
                  id="services-heading"
                  initial={{ opacity: 0.92, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="text-[length:var(--step-head)] font-bold tracking-[-0.028em] text-[var(--ink)]"
                >
                  Studio disciplines
                </motion.h2>
                <p className="mt-4 max-w-[36ch] text-[length:var(--step-body)] text-[var(--ink)]">
                  End-to-end architectural design, structural calculations, authority consent packages, and BOQ estimation under one roof.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:col-span-8">
                {STUDIO_DISCIPLINES.map((discipline, idx) => (
                  <motion.div
                    key={discipline}
                    initial={{ opacity: 0.92, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.4, delay: idx * 0.03, ease: EASE }}
                    className="bg-[var(--bg)] px-5 py-4 text-[length:var(--step-body)] font-medium text-[var(--ink)]"
                  >
                    {discipline}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: ABOUT — Studio Monograph & Exploded Isometric Study */}
        <section
          id="practice"
          aria-labelledby="practice-heading"
          className="w-full bg-[var(--bg)] px-5 py-20 md:px-8 md:py-28"
        >
          <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <motion.h2
                id="practice-heading"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="text-[length:var(--step-head)] font-bold tracking-[-0.028em] text-[var(--ink)]"
              >
                Buildings as found objects
              </motion.h2>

              <blockquote className="mt-7 text-[length:var(--step-lead)] leading-[1.4] text-[var(--accent)]">
                “Buildings are artefacts as their appeal is that they also seem, in a world littered with architectural relics, to have the status of found objects — unpremeditated slices of the world.”
              </blockquote>

              <p className="mt-6 text-[length:var(--step-body)] text-[var(--ink)]">
                Founded in 2014 by registered Maldivian architect {ARTEFACT_INFO.principal}, Artefact pairs artistic spatial inquiry with rigorous climate-conscious planning, structural efficiency, and honest materials across Malé, Hulhumalé, Rasdhoo, Guraidhoo, and Addu City.
              </p>

              <p className="mt-5 text-[length:var(--step-small)] font-semibold text-[var(--muted)]">
                “Fast service. Affordable prices. Highly recommended.” — Waheed Imad, Google Maps (5/5)
              </p>
            </div>

            <div className="overflow-hidden bg-[var(--surface)] lg:col-span-6">
              <img
                src="/images/vilares-villa.jpg"
                alt="Vilares Villa axonometric architectural concept study by Architect Ahmed Ameel at Artefact"
                width={1024}
                height={724}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* SECTION 3: HOW-IT-WORKS — Four Architectural Stages */}
        <section
          aria-labelledby="process-heading"
          className="w-full bg-[var(--surface)] px-5 py-20 md:px-8 md:py-28"
        >
          <div className="mx-auto max-w-[1400px]">
            <h2
              id="process-heading"
              className="text-[length:var(--step-head)] font-bold tracking-[-0.028em] text-[var(--ink)]"
            >
              From concept to site
            </h2>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {STUDIO_STAGES.map((stage) => (
                <article key={stage.title} className="bg-[var(--bg)]">
                  <div className="aspect-[16/10] overflow-hidden bg-[var(--surface-elevated)]">
                    <img
                      src={stage.image}
                      alt={stage.alt}
                      width={800}
                      height={500}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-[length:var(--step-lead)] font-bold leading-[1.15] text-[var(--ink)]">
                      {stage.title}
                    </h3>
                    <p className="mt-3 text-[length:var(--step-body)] text-[var(--ink)]">
                      {stage.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: INTERACTIVE ARCHITECTURAL COMMISSION BRIEF BUILDER */}
        <section
          id="commission"
          aria-labelledby="commission-heading"
          className="w-full bg-[var(--bg)] px-5 py-20 md:px-8 md:py-28"
        >
          <div className="mx-auto max-w-[1400px]">
            <CommissionBriefBuilder />
          </div>
        </section>

        {/* SECTION 5: CONTACT — Sentence, Studio Plate, Two Links */}
        <section
          id="visit"
          aria-labelledby="visit-heading"
          className="w-full bg-[var(--surface)] px-5 py-20 md:px-8 md:py-24"
        >
          <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2
                id="visit-heading"
                className="text-[length:var(--step-head)] font-bold tracking-[-0.028em] text-[var(--ink)]"
              >
                Visit the Buruzu Magu studio
              </h2>
              <p className="mt-4 text-[length:var(--step-body)] text-[var(--ink)]">
                {ARTEFACT_INFO.addressLine1}, {ARTEFACT_INFO.addressLine2}. Open {ARTEFACT_INFO.hours}.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${ARTEFACT_INFO.whatsappDigits}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-gold inline-flex h-13 items-center gap-2 bg-[var(--accent)] px-6 text-[length:var(--step-body)] font-bold text-[var(--accent-ink)] tabular-nums"
                >
                  <Icons8Icon name="whatsapp" color="111110" size={18} />
                  WhatsApp {ARTEFACT_INFO.phone}
                </a>
                <a
                  href={`mailto:${ARTEFACT_INFO.email}`}
                  className="inline-flex h-13 items-center gap-2 bg-[var(--bg)] px-6 text-[length:var(--step-small)] font-semibold text-[var(--ink)] hover:bg-[var(--surface-elevated)]"
                >
                  <Icons8Icon name="mail" color="c8a86b" size={16} />
                  {ARTEFACT_INFO.email}
                </a>
              </div>
            </div>

            <div className="aspect-[16/10] overflow-hidden bg-[var(--bg)] lg:col-span-6">
              <img
                src="/images/turkish-bath.jpg"
                alt="Bespoke marble and mosaic interior architecture crafted by Artefact Studio in Malé"
                width={1100}
                height={619}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 6: FOOTER — A Single Quiet Line */}
      <footer className="bg-[var(--bg)] px-5 py-10 md:px-8">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 text-[length:var(--step-small)] text-[var(--muted)]">
          <p>
            <strong className="font-bold text-[var(--ink)]">ARTEFACT</strong> · {ARTEFACT_INFO.principal} · Malé, Maldives (Est. 2014) ·{' '}
            <a href="https://icons8.com" target="_blank" rel="noreferrer" className="underline hover:text-[var(--ink)]">
              Icons by Icons8
            </a>
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={ARTEFACT_INFO.instagram}
              target="_blank"
              rel="noreferrer"
              className="nav-link text-[var(--ink)]"
            >
              Instagram {ARTEFACT_INFO.instagramHandle}
            </a>
            <a href={`mailto:${ARTEFACT_INFO.email}`} className="nav-link text-[var(--ink)]">
              {ARTEFACT_INFO.email}
            </a>
            <a
              href={`tel:${ARTEFACT_INFO.phone.replace(/[^+\d]/g, '')}`}
              className="nav-link text-[var(--ink)] tabular-nums"
            >
              {ARTEFACT_INFO.phone}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
