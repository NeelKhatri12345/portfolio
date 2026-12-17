import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { Monogram } from './icons/BrandIcons';
import { Kbd } from './ui/Kbd';
import { ThemeToggle } from './ui/ThemeToggle';
import { isMac, useCommandPalette } from './command/CommandPaletteContext';
import { moreLinks, observedSections, type SectionLink } from '../lib/navigation';
import { profile } from '../data/profile';
import { resumeUrl } from '../lib/site';
import { useScrolled } from '../hooks/useScrolled';
import { useActiveSection } from '../hooks/useActiveSection';
import { useSectionNavigation } from '../hooks/useSectionNavigation';

function ActiveBar({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute inset-x-3 -bottom-[13px] h-px bg-accent transition-opacity duration-300 ${active ? 'opacity-100' : 'opacity-0'}`}
    />
  );
}

const linkClass = (active: boolean) =>
  `relative flex items-center gap-1 rounded-[var(--radius-sm)] px-3 py-2 text-[13.5px] transition-colors ${
    active ? 'text-fg' : 'text-fg-muted hover:text-fg'
  }`;

export function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const onProjects = location.pathname.startsWith('/projects');
  const onCertifications = location.pathname.startsWith('/certifications');
  const onResume = location.pathname.startsWith('/resume');
  const scrolled = useScrolled();
  const activeSection = useActiveSection(observedSections, isHome);
  const goToSection = useSectionNavigation();
  const { setOpen: setPaletteOpen } = useCommandPalette();
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
    setMoreOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen && !moreOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (moreOpen) moreButtonRef.current?.focus();
      setMenuOpen(false);
      setMoreOpen(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (moreOpen && !moreRef.current?.contains(e.target as Node)) setMoreOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPointer);
    };
  }, [menuOpen, moreOpen]);

  const current = isHome ? (activeSection ?? 'top') : null;
  const homeActive = current === 'top';
  const moreActive = Boolean(current && moreLinks.some((l) => l.section === current));

  const onHomeClick = (e: MouseEvent<HTMLAnchorElement>) => {
    setMenuOpen(false);
    if (isHome && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      goToSection('top');
    }
  };

  const onSectionClick = (e: MouseEvent<HTMLAnchorElement>, link: SectionLink) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    setMenuOpen(false);
    setMoreOpen(false);
    goToSection(link.section);
  };

  const focusMoreItem = (index: number) => {
    const items = moreRef.current?.querySelectorAll<HTMLAnchorElement>('[data-more-item]');
    if (!items?.length) return;
    items[(index + items.length) % items.length].focus();
  };

  const onMoreButtonKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setMoreOpen(true);
      const last = e.key === 'ArrowUp';
      requestAnimationFrame(() => focusMoreItem(last ? -1 : 0));
    }
  };

  const onMoreListKeyDown = (e: ReactKeyboardEvent<HTMLUListElement>) => {
    const items = Array.from(moreRef.current?.querySelectorAll<HTMLAnchorElement>('[data-more-item]') ?? []);
    const index = items.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === 'ArrowDown') focusMoreItem(index + 1);
    else if (e.key === 'ArrowUp') focusMoreItem(index - 1);
    else if (e.key === 'Home') focusMoreItem(0);
    else if (e.key === 'End') focusMoreItem(-1);
    else return;
    e.preventDefault();
  };

  const solid = scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        solid ? 'border-b border-line bg-ink-950/80 backdrop-blur-xl backdrop-saturate-150' : 'border-b border-transparent'
      }`}
    >
      <nav aria-label="Primary" className="container-page flex h-16 items-center justify-between gap-6">
        <Link to="/" onClick={onHomeClick} className="group flex items-center gap-3 rounded-md" aria-label={`${profile.name} — home`}>
          <Monogram size={30} className="transition-transform duration-300 group-hover:scale-[1.04]" />
          <span className="text-[15px] font-semibold tracking-[-0.01em] text-fg">{profile.name}</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          <ul className="flex items-center gap-0.5">
            <li>
              <Link to="/" onClick={onHomeClick} aria-current={homeActive ? 'page' : undefined} className={linkClass(homeActive)}>
                Home
                <ActiveBar active={homeActive} />
              </Link>
            </li>
            <li>
              <Link to="/projects" aria-current={onProjects ? 'page' : undefined} className={linkClass(onProjects)}>
                Projects
                <ActiveBar active={onProjects} />
              </Link>
            </li>
            <li>
              <Link to="/certifications" aria-current={onCertifications ? 'page' : undefined} className={linkClass(onCertifications)}>
                Certifications
                <ActiveBar active={onCertifications} />
              </Link>
            </li>
            {resumeUrl && (
              <li>
                <Link to="/resume" aria-current={onResume ? 'page' : undefined} className={linkClass(onResume)}>
                  Resume
                  <ActiveBar active={onResume} />
                </Link>
              </li>
            )}
            <li>
              <div
                ref={moreRef}
                className="relative"
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setMoreOpen(false);
                }}
              >
                <button
                  ref={moreButtonRef}
                  type="button"
                  aria-expanded={moreOpen}
                  aria-controls="more-menu"
                  onClick={() => setMoreOpen((v) => !v)}
                  onKeyDown={onMoreButtonKeyDown}
                  className={linkClass(moreActive || moreOpen)}
                >
                  More
                  <ChevronDown
                    size={14}
                    strokeWidth={1.8}
                    className={`transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                  <ActiveBar active={moreActive} />
                </button>

                {moreOpen && (
                  <ul
                    id="more-menu"
                    onKeyDown={onMoreListKeyDown}
                    className="absolute top-full right-0 mt-3 w-56 overflow-hidden rounded-[var(--radius-md)] border border-line-strong bg-ink-900/95 p-1.5 shadow-[0_24px_60px_-20px_var(--color-shadow)] backdrop-blur-xl animate-fade-up [animation-duration:0.25s]"
                  >
                    {moreLinks.map((link) => {
                      const active = current === link.section;
                      return (
                        <li key={link.section}>
                          <a
                            data-more-item
                            href={`/#${link.section}`}
                            onClick={(e) => onSectionClick(e, link)}
                            aria-current={active ? 'location' : undefined}
                            className={`flex items-center justify-between rounded-[var(--radius-sm)] px-3 py-2 text-[13.5px] transition-colors hover:bg-overlay/[0.05] hover:text-fg focus-visible:bg-overlay/[0.05] focus-visible:text-fg focus-visible:outline-none ${
                              active ? 'text-fg' : 'text-fg-muted'
                            }`}
                          >
                            {link.label}
                            {active && <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </li>
          </ul>

          <span className="mx-2 h-5 w-px bg-line" aria-hidden="true" />

          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="flex h-9 items-center gap-2 rounded-[var(--radius-sm)] border border-line bg-overlay/[0.02] px-2.5 text-[13px] text-fg-subtle transition-colors hover:border-line-strong hover:text-fg-muted lg:pr-1.5 lg:pl-3"
            aria-label="Open command palette"
            aria-keyshortcuts={isMac ? 'Meta+K' : 'Control+K'}
          >
            <Search size={14} strokeWidth={1.8} aria-hidden="true" />
            <span className="hidden lg:inline">Search</span>
            <span className="ml-3 hidden gap-0.5 lg:flex">
              <Kbd>{isMac ? '⌘' : 'Ctrl'}</Kbd>
              <Kbd>K</Kbd>
            </span>
          </button>

          <ThemeToggle className="ml-2 flex size-9 items-center justify-center rounded-[var(--radius-sm)] border border-line bg-overlay/[0.02] text-fg-subtle transition-colors hover:border-line-strong hover:text-fg" />
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle className="flex size-10 items-center justify-center rounded-[var(--radius-sm)] text-fg-muted hover:text-fg" />
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="flex size-10 items-center justify-center rounded-[var(--radius-sm)] text-fg-muted hover:text-fg"
            aria-label="Open command palette"
          >
            <Search size={18} strokeWidth={1.8} />
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="flex size-10 items-center justify-center rounded-[var(--radius-sm)] text-fg-muted hover:text-fg"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X size={20} strokeWidth={1.8} /> : <Menu size={20} strokeWidth={1.8} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-x-0 top-16 bottom-0 -z-10 bg-ink-950/70 backdrop-blur-sm md:hidden"
        />
      )}
      {menuOpen && (
        <div id="mobile-menu" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line md:hidden">
          <div className="container-page py-3">
            <ul className="flex flex-col">
              <li className="animate-fade-up">
                <Link
                  to="/"
                  onClick={onHomeClick}
                  aria-current={homeActive ? 'page' : undefined}
                  className={`flex items-center justify-between border-b border-line py-3.5 text-[17px] ${homeActive ? 'text-fg' : 'text-fg-muted'}`}
                >
                  Home
                  {homeActive && <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />}
                </Link>
              </li>
              <li className="animate-fade-up [animation-delay:30ms]">
                <Link
                  to="/projects"
                  aria-current={onProjects ? 'page' : undefined}
                  className={`flex items-center justify-between border-b border-line py-3.5 text-[17px] ${onProjects ? 'text-fg' : 'text-fg-muted'}`}
                >
                  Projects
                  {onProjects && <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />}
                </Link>
              </li>
              <li className="animate-fade-up [animation-delay:45ms]">
                <Link
                  to="/certifications"
                  aria-current={onCertifications ? 'page' : undefined}
                  className={`flex items-center justify-between border-b border-line py-3.5 text-[17px] ${onCertifications ? 'text-fg' : 'text-fg-muted'}`}
                >
                  Certifications
                  {onCertifications && <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />}
                </Link>
              </li>
              {resumeUrl && (
                <li className="animate-fade-up [animation-delay:55ms]">
                  <Link
                    to="/resume"
                    aria-current={onResume ? 'page' : undefined}
                    className={`flex items-center justify-between border-b border-line py-3.5 text-[17px] ${onResume ? 'text-fg' : 'text-fg-muted'}`}
                  >
                    Resume
                    {onResume && <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />}
                  </Link>
                </li>
              )}
            </ul>

            <p className="eyebrow mt-6 mb-1 animate-fade-up [animation-delay:60ms]" id="mobile-more-label">
              More
            </p>
            <ul aria-labelledby="mobile-more-label" className="grid grid-cols-2 gap-x-6">
              {moreLinks.map((link, i) => {
                const active = current === link.section;
                return (
                  <li key={link.section} className="animate-fade-up" style={{ animationDelay: `${90 + i * 25}ms` }}>
                    <a
                      href={`/#${link.section}`}
                      onClick={(e) => onSectionClick(e, link)}
                      aria-current={active ? 'location' : undefined}
                      className={`flex items-center justify-between border-b border-line py-3 text-[15px] ${active ? 'text-fg' : 'text-fg-muted'}`}
                    >
                      {link.label}
                      {active && <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
