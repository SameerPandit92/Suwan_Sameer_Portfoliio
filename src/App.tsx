import { type FormEvent, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Eye,
  FileText,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  X,
} from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCE,
  KEY_FACTS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type ProjectCaseStudy,
} from './data/portfolioData';
import { ArchitectureDiagram } from './components/ArchitectureDiagram';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';

type BlueprintSystemId = 'ats' | 'scm' | 'erp';
type CompanyFilter = 'all' | 'chetu' | 'sanchay';

const NAV_LINKS = [
  { label: 'Systems', href: '#systems' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Resume', href: '#resume' },
];

const MARQUEE_ITEMS = [
  'ASP.NET Core Web API',
  'Clean Architecture',
  'Onion Architecture',
  'Microservices',
  'Entity Framework Core',
  'SQL Server',
  'Angular 18+',
  'Multi-Tenant Systems',
  'ASP.NET Identity',
  '2FA & SSO',
  'Google Maps API',
  'PayChex API',
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedBlueprint, setSelectedBlueprint] = useState<BlueprintSystemId>('ats');
  const [activeLayerBySystem, setActiveLayerBySystem] = useState<Record<BlueprintSystemId, string>>({
    ats: 'ats-domain',
    scm: 'scm-services',
    erp: 'erp-uow',
  });
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [companyFilter, setCompanyFilter] = useState<CompanyFilter>('all');
  const [skillFilter, setSkillFilter] = useState<string>('all');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [photoError, setPhotoError] = useState(false);

  // Contact form state (constructs real mailto draft)
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const activeBlueprintProject = useMemo(
    () => PROJECTS.find((p) => p.id === selectedBlueprint) ?? PROJECTS[0],
    [selectedBlueprint]
  );

  const activeBlueprintLayer = useMemo(() => {
    const layers = activeBlueprintProject.diagramLayers ?? [];
    const selectedId = activeLayerBySystem[selectedBlueprint];
    return layers.find((l) => l.id === selectedId) ?? layers[0];
  }, [activeBlueprintProject, activeLayerBySystem, selectedBlueprint]);

  const filteredExperience = useMemo(() => {
    if (companyFilter === 'chetu') {
      return EXPERIENCE.filter((e) => e.company.toLowerCase().includes('chetu'));
    }
    if (companyFilter === 'sanchay') {
      return EXPERIENCE.filter((e) => e.company.toLowerCase().includes('sanchay'));
    }
    return EXPERIENCE;
  }, [companyFilter]);

  const filteredSkills = useMemo(() => {
    if (skillFilter === 'all') return SKILL_GROUPS;
    return SKILL_GROUPS.filter((g) => g.id === skillFilter);
  }, [skillFilter]);

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 1800);
    } catch {
      setCopiedField(null);
    }
  };

  const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = senderName.trim();
    const cleanEmail = senderEmail.trim();
    const cleanMessage = messageBody.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setFormNotice('Please enter your name, email address, and message.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${cleanName}`);
    const body = encodeURIComponent(
      `${cleanMessage}\n\n— ${cleanName}\nReply to: ${cleanEmail}`
    );
    setFormNotice('Opening your email client with a pre-filled draft.');
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#0F172A] flex flex-col">
      {/* Top Bar Contract: strictly 3 zones */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#FAFBFD]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="#top"
            className="font-display text-base sm:text-lg font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            {PROFILE.shortName}
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-slate-900 hover:underline underline-offset-4 decoration-slate-300 whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action (with mobile drawer button only on small screens) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1E40AF] whitespace-nowrap shrink-0"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation sheet */}
        {mobileMenuOpen && (
          <nav
            className="md:hidden border-t border-slate-200 bg-white px-6 py-4 space-y-1"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 text-sm font-medium text-slate-700 hover:text-[#1D4ED8] border-b border-slate-100 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex w-full items-center justify-center rounded-lg bg-[#1D4ED8] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1E40AF] transition-colors"
              >
                Contact
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Hero Split */}
        <section className="relative overflow-hidden border-b border-slate-200 bg-[#FAFBFD]">
          {/* Subtle fading architectural grid backdrop */}
          <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />

          <div className="relative mx-auto max-w-6xl px-6 lg:px-8 pt-12 pb-14 lg:pt-20 lg:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Column: Editorial Typographic Hierarchy */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div className="space-y-6">
                  <p className="text-sm font-medium text-slate-500">
                    <span>{PROFILE.roleHeadline}</span>
                    <span className="mx-2 text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <span>{PROFILE.location}</span>
                    <span className="mx-2 text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-semibold text-[#1D4ED8]">{PROFILE.availability}</span>
                  </p>

                  <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.05] tracking-[-0.025em] text-[#0B1221] max-w-2xl">
                    Building scalable{' '}
                    <span className="text-[#1D4ED8]">.NET</span> enterprise systems
                  </h1>

                  <p className="text-[15px] sm:text-base leading-[1.7] text-slate-600 max-w-xl">
                    {PROFILE.summary}
                  </p>
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#systems"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1221] px-5 py-3 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
                  >
                    Explore Systems
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Eye className="h-4 w-4 text-slate-500" />
                    Preview CV
                  </button>
                  <a
                    href={PROFILE.cvUrl}
                    download={PROFILE.cvDownloadName}
                    className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-slate-600 hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="h-4 w-4" />
                    Download PDF
                  </a>
                </div>
              </div>

              {/* Right Column: Layered Architectural Portrait */}
              <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
                <div className="relative w-full max-w-[400px]">
                  {/* Offset editorial backing plane */}
                  <div
                    className="hidden sm:block absolute -bottom-3 -right-3 h-full w-full rounded-2xl border border-slate-300/90 bg-slate-100"
                    aria-hidden="true"
                  />
                  <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-lg shadow-slate-900/5">
                    {photoError ? (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-center p-8">
                        <span className="font-display text-3xl font-semibold text-slate-700">
                          ST
                        </span>
                        <span className="mt-2 text-sm font-medium text-slate-600">
                          {PROFILE.name}
                        </span>
                        <span className="mt-1 text-xs text-slate-500">{PROFILE.roleHeadline}</span>
                      </div>
                    ) : (
                      <img
                        src={PROFILE.photoUrl}
                        alt={`${PROFILE.name} — ${PROFILE.roleHeadline}`}
                        referrerPolicy="no-referrer"
                        onError={() => setPhotoError(true)}
                        className="h-full w-full object-cover object-top"
                      />
                    )}
                  </div>
                  {/* Quiet caption bar below portrait */}
                  <div className="relative mt-5 flex items-center justify-between gap-4 border-t border-slate-200 pt-3 text-xs">
                    <span className="font-medium text-slate-800">{PROFILE.name}</span>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#1D4ED8] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
                    >
                      LinkedIn
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-width key facts row below hero split */}
            <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200">
              {KEY_FACTS.map((fact) => (
                <div key={fact.label} className="bg-white px-5 py-5 sm:px-6">
                  <div className="font-display text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-[#0B1221] tabular-nums">
                    {fact.value}
                  </div>
                  <div className="mt-1 text-xs sm:text-sm text-slate-500">{fact.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Subtle discipline marquee ribbon */}
        <div
          className="marquee-wrap overflow-hidden border-b border-slate-800 bg-[#0B1221] py-3.5 select-none"
          aria-hidden="true"
        >
          <div className="animate-marquee flex w-max items-center gap-8 text-xs font-mono tracking-wide text-slate-300">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={idx} className="flex items-center gap-8 whitespace-nowrap">
                <span>{item}</span>
                <span className="text-[#3B82F6]">·</span>
              </span>
            ))}
          </div>
        </div>

        {/* Selected Systems / Case Studies (Deep Navy Statement Band) */}
        <section id="systems" className="bg-[#0B1221] text-white">
          <div className="mx-auto max-w-6xl px-6 lg:px-8 py-20 lg:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-white/10">
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  Selected Systems
                </h2>
                <p className="mt-2.5 text-[15px] text-slate-300 max-w-2xl leading-relaxed">
                  Enterprise platforms engineered with modular architecture, SQL Server performance
                  tuning, external API integrations, and role-based security.
                </p>
              </div>
              <span className="text-xs text-slate-400 whitespace-nowrap shrink-0">
                Select any system for architecture details
              </span>
            </div>

            {/* Interactive Architecture Blueprints — Crisp white drafting surface on dark navy */}
            <div className="mt-10 rounded-2xl border border-white/15 bg-white text-slate-900 overflow-hidden shadow-xl shadow-black/25">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-6 py-4 bg-white">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">Architecture Blueprints</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Switch systems and click any layer to inspect its responsibilities
                  </p>
                </div>
                <div
                  className="flex items-center gap-1 rounded-lg bg-slate-100 p-1"
                  role="tablist"
                  aria-label="Select system architecture"
                >
                  {(
                    [
                      { id: 'ats', label: 'ATS Platform' },
                      { id: 'scm', label: 'Supply Chain' },
                      { id: 'erp', label: 'ERP Suite' },
                    ] as { id: BlueprintSystemId; label: string }[]
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selectedBlueprint === tab.id}
                      onClick={() => setSelectedBlueprint(tab.id)}
                      className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selectedBlueprint === tab.id
                          ? 'bg-[#0B1221] text-white shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-7 blueprint-grid px-6 py-7 flex flex-col justify-center">
                  <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-900">
                      {activeBlueprintProject.title}
                    </span>
                    <span className="text-xs font-mono text-slate-500">
                      {activeBlueprintProject.architecture}
                    </span>
                  </div>
                  {activeBlueprintProject.diagramLayers && (
                    <ArchitectureDiagram
                      system={selectedBlueprint}
                      layers={activeBlueprintProject.diagramLayers}
                      activeLayerId={activeLayerBySystem[selectedBlueprint]}
                      onSelectLayer={(layerId) =>
                        setActiveLayerBySystem((prev) => ({
                          ...prev,
                          [selectedBlueprint]: layerId,
                        }))
                      }
                    />
                  )}
                </div>

                <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-slate-200 bg-[#FAFBFD] p-6 sm:p-8 flex flex-col justify-between gap-6">
                  {activeBlueprintLayer && (
                    <div className="space-y-3">
                      <div>
                        <div className="font-mono text-xs font-medium text-[#1D4ED8]">
                          {activeBlueprintLayer.label}
                        </div>
                        <h4 className="font-display text-xl font-semibold text-slate-900 mt-1">
                          {activeBlueprintLayer.sublabel}
                        </h4>
                      </div>
                      <p className="text-sm leading-relaxed text-slate-600">
                        {activeBlueprintLayer.summary}
                      </p>
                      <p className="text-xs text-slate-500 pt-1">
                        {activeBlueprintLayer.technologies.join(' · ')}
                      </p>
                    </div>
                  )}

                  <div className="border-t border-slate-200 pt-4 flex items-center justify-between gap-4">
                    <span className="text-xs font-mono text-slate-500 tabular-nums">
                      {activeBlueprintProject.period}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(activeBlueprintProject)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B1221] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Full case study
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
              {PROJECTS.map((project, index) => {
                const isPrimarySpan = index === 0 || index === 3;
                return (
                  <article
                    key={project.id}
                    className={`group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111B2E] p-6 sm:p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3B82F6]/60 ${
                      isPrimarySpan ? 'lg:col-span-7' : 'lg:col-span-5'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400 font-mono tabular-nums">
                        <span className="font-semibold text-[#60A5FA]">{project.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.company}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.period}</span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-white">
                        {project.title}
                      </h3>

                      <p className="mt-1.5 text-sm font-medium text-[#93C5FD]">
                        {project.architecture}
                      </p>

                      <p className="mt-4 text-[15px] leading-relaxed text-slate-300">
                        {project.summary}
                      </p>

                      <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                        {project.highlights.slice(0, 3).map((point, idx) => (
                          <li
                            key={idx}
                            className="text-sm leading-relaxed text-slate-200 flex items-start gap-2.5"
                          >
                            <span className="text-[#3B82F6] select-none" aria-hidden="true">
                              —
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                      <p className="text-xs text-slate-400 leading-relaxed max-w-md">
                        {project.stack.slice(0, 5).join(' · ')}
                      </p>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-white transition-colors group-hover:text-[#60A5FA] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Inspect System
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Career Experience */}
        <section id="experience" className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-6 lg:px-8 py-20 lg:py-24">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-slate-200">
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
                  Experience
                </h2>
                <p className="mt-2.5 text-[15px] text-slate-600 max-w-xl">
                  Four years of continuous delivery across enterprise web applications, APIs, and
                  database-intensive platforms.
                </p>
              </div>

              <div
                className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1 self-start sm:self-auto"
                role="tablist"
                aria-label="Filter experience by company"
              >
                {(
                  [
                    { id: 'all', label: 'All Roles' },
                    { id: 'chetu', label: 'Chetu India' },
                    { id: 'sanchay', label: 'Sanchay Tech' },
                  ] as { id: CompanyFilter; label: string }[]
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={companyFilter === tab.id}
                    onClick={() => setCompanyFilter(tab.id)}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      companyFilter === tab.id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-slate-200">
              {filteredExperience.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 py-10 lg:py-12"
                >
                  <div className="lg:col-span-4 space-y-1.5 lg:sticky lg:top-24 self-start">
                    <div className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
                      {item.period}
                    </div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-slate-900">
                      {item.company}
                    </h3>
                    <div className="text-sm font-medium text-slate-700">{item.role}</div>
                    <div className="text-sm text-slate-500 pt-1">{item.focus}</div>
                  </div>

                  <div className="lg:col-span-8 space-y-6">
                    <ul className="space-y-3">
                      {item.responsibilities.map((bullet, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-[15px] leading-relaxed text-slate-700"
                        >
                          <span className="font-mono text-xs text-slate-400 tabular-nums pt-1 shrink-0">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
                      <span className="font-medium text-slate-700">Core focus: </span>
                      {item.keyStack.join(' · ')}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Skills Matrix */}
        <section id="skills" className="border-t border-slate-200 bg-[#FAFBFD]">
          <div className="mx-auto max-w-6xl px-6 lg:px-8 py-20 lg:py-24">
            <div className="space-y-6 pb-10 border-b border-slate-200">
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
                  Technical Skills
                </h2>
                <p className="mt-2.5 text-[15px] text-slate-600 max-w-2xl">
                  Core languages, frameworks, architecture patterns, data technologies, and security
                  tools applied in production systems.
                </p>
              </div>

              <div
                className="flex flex-wrap items-center gap-1.5"
                role="tablist"
                aria-label="Filter skills by category"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={skillFilter === 'all'}
                  onClick={() => setSkillFilter('all')}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    skillFilter === 'all'
                      ? 'bg-[#0F172A] text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  All Categories
                </button>
                {SKILL_GROUPS.map((group) => (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={skillFilter === group.id}
                    onClick={() => setSkillFilter(group.id)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      skillFilter === group.id
                        ? 'bg-[#0F172A] text-white'
                        : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
                    }`}
                  >
                    {group.category}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-slate-200">
              {filteredSkills.map((group) => (
                <div
                  key={group.id}
                  className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-6 items-baseline"
                >
                  <div className="md:col-span-3">
                    <h3 className="text-sm font-semibold text-slate-900">{group.category}</h3>
                  </div>
                  <div className="md:col-span-6">
                    <p className="text-[15px] leading-relaxed text-slate-700">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                  <div className="md:col-span-3 md:text-right">
                    <p className="text-xs leading-relaxed text-slate-500">{group.appliedIn}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education & Resume Section */}
        <section id="education" className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-6 lg:px-8 py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Education */}
              <div className="lg:col-span-7">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
                  Education
                </h2>
                <div className="mt-8 divide-y divide-slate-200 border-t border-slate-200">
                  {EDUCATION.map((entry) => (
                    <div
                      key={entry.id}
                      className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-6 py-5"
                    >
                      <div>
                        <h3 className="text-base font-semibold text-slate-900">{entry.degree}</h3>
                        <p className="mt-1 text-sm text-slate-600">{entry.institution}</p>
                      </div>
                      <span className="text-xs font-medium text-slate-500 whitespace-nowrap shrink-0">
                        {entry.boardOrUniversity}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200 text-sm text-slate-600 space-y-1.5">
                  <p>{PROFILE.declaration}</p>
                  <p className="text-xs text-slate-500">
                    Place: {PROFILE.location.split(',')[0]} ·{' '}
                    <span className="font-semibold text-slate-900">{PROFILE.name}</span>
                  </p>
                </div>
              </div>

              {/* Curriculum Vitae Document Card */}
              <div id="resume" className="lg:col-span-5 scroll-mt-24">
                <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 sm:p-8 space-y-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-900">
                        Curriculum Vitae
                      </h2>
                      <p className="mt-1.5 text-sm text-slate-600">
                        View the complete two-page PDF resume inline or download a copy for your
                        records.
                      </p>
                    </div>
                    <FileText className="h-6 w-6 text-slate-400 shrink-0 mt-1" />
                  </div>

                  {/* Clean typographic mini-sheet preview */}
                  <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
                    <div className="flex items-center gap-3.5 border-b border-slate-100 pb-3.5">
                      {!photoError && (
                        <img
                          src={PROFILE.photoUrl}
                          alt={PROFILE.name}
                          referrerPolicy="no-referrer"
                          onError={() => setPhotoError(true)}
                          className="h-12 w-12 rounded-lg object-cover object-top border border-slate-200 shrink-0"
                        />
                      )}
                      <div className="min-w-0">
                        <div className="font-display text-base font-semibold text-slate-900 truncate">
                          {PROFILE.name}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5 leading-relaxed line-clamp-2">
                          {PROFILE.subHeadline}
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs">
                      <div>
                        <span className="text-slate-400 block">Format</span>
                        <span className="text-slate-700 font-medium">PDF · 2 Pages</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Location</span>
                        <span className="text-slate-700 font-medium">{PROFILE.location}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Experience</span>
                        <span className="text-slate-700 font-medium">4+ Years (.NET)</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Joining Status</span>
                        <span className="text-slate-700 font-medium">Immediate Joiner</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setResumeOpen(true)}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F172A] px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Eye className="h-4 w-4" />
                      Preview PDF
                    </button>
                    <a
                      href={PROFILE.cvUrl}
                      download={PROFILE.cvDownloadName}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap"
                    >
                      <Download className="h-4 w-4" />
                      Download
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="border-t border-slate-200 bg-[#FAFBFD]">
          <div className="mx-auto max-w-6xl px-6 lg:px-8 py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              {/* Direct Contact Info — Deep Navy Statement Card */}
              <div className="lg:col-span-5">
                <div className="flex h-full flex-col justify-between rounded-2xl bg-[#0B1221] p-7 sm:p-9 text-white shadow-xl shadow-slate-900/10">
                  <div className="space-y-8">
                    <div>
                      <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                        Get in Touch
                      </h2>
                      <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                        Open to .NET Developer, ASP.NET Core Web API, and Full-Stack .NET + Angular
                        opportunities. {PROFILE.availability}.
                      </p>
                    </div>

                    <div className="space-y-5 border-t border-white/10 pt-6">
                      {/* Email Row */}
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <Mail className="h-4 w-4 text-[#60A5FA] shrink-0" />
                          <div className="min-w-0">
                            <div className="text-xs text-slate-400">Email</div>
                            <a
                              href={`mailto:${PROFILE.email}`}
                              className="text-sm font-medium text-white hover:text-[#93C5FD] transition-colors truncate block"
                            >
                              {PROFILE.email}
                            </a>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy('email', PROFILE.email)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {copiedField === 'email' ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#60A5FA]" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              Copy
                            </>
                          )}
                        </button>
                      </div>

                      {/* Phone Row */}
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <Phone className="h-4 w-4 text-[#60A5FA] shrink-0" />
                          <div className="min-w-0">
                            <div className="text-xs text-slate-400">Phone</div>
                            <a
                              href={`tel:+91${PROFILE.phone}`}
                              className="text-sm font-medium text-white hover:text-[#93C5FD] transition-colors tabular-nums"
                            >
                              {PROFILE.phoneDisplay}
                            </a>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy('phone', PROFILE.phone)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {copiedField === 'phone' ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#60A5FA]" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              Copy
                            </>
                          )}
                        </button>
                      </div>

                      {/* Location Row */}
                      <div className="flex items-center gap-3">
                        <MapPin className="h-4 w-4 text-[#60A5FA] shrink-0" />
                        <div>
                          <div className="text-xs text-slate-400">Location</div>
                          <div className="text-sm font-medium text-white">{PROFILE.location}</div>
                        </div>
                      </div>

                      {/* LinkedIn Row */}
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <Linkedin className="h-4 w-4 text-[#60A5FA] shrink-0" />
                          <div className="min-w-0">
                            <div className="text-xs text-slate-400">LinkedIn</div>
                            <a
                              href={PROFILE.linkedinUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-sm font-medium text-white hover:text-[#93C5FD] transition-colors truncate block"
                            >
                              {PROFILE.linkedinHandle}
                            </a>
                          </div>
                        </div>
                        <a
                          href={PROFILE.linkedinUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
                        >
                          Profile
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Email Composer Form */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleContactSubmit}
                  className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5"
                  noValidate
                >
                  <div>
                    <h3 className="font-display text-xl font-semibold text-slate-900">
                      Send a Message
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Prepares a direct email draft to {PROFILE.email}.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => {
                          setSenderName(e.target.value);
                          if (formNotice) setFormNotice(null);
                        }}
                        placeholder="Hiring manager or recruiter"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-slate-700 mb-1.5"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => {
                          setSenderEmail(e.target.value);
                          if (formNotice) setFormNotice(null);
                        }}
                        placeholder="name@company.com"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={messageBody}
                      onChange={(e) => {
                        setMessageBody(e.target.value);
                        if (formNotice) setFormNotice(null);
                      }}
                      placeholder="Share the role details, team stack, or interview schedule."
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/15 resize-y"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      Compose Email
                    </button>
                    {formNotice && (
                      <p className="text-xs text-slate-600" role="status">
                        {formNotice}
                      </p>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#systems" className="hover:text-slate-900 transition-colors">
              Systems
            </a>
            <a href="#experience" className="hover:text-slate-900 transition-colors">
              Experience
            </a>
            <a href="#skills" className="hover:text-slate-900 transition-colors">
              Skills
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-900 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.cvUrl}
              download={PROFILE.cvDownloadName}
              className="hover:text-slate-900 transition-colors"
            >
              Download CV
            </a>
          </div>
        </div>
      </footer>

      {/* Case Study Detail Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      {/* PDF Resume Preview Modal */}
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
