import { useEffect, useState, type MouseEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { FileDown, Menu, Search, X } from 'lucide-react';
import { Monogram } from './icons/BrandIcons';
import { Kbd } from './ui/Kbd';
import { isMac, useCommandPalette } from './command/CommandPaletteContext';
import { navItems, observedSections, type NavItem } from '../lib/navigation';
import { profile } from '../data/profile';
import { resumeUrl } from '../lib/site';
import { useScrolled } from '../hooks/useScrolled';
import { useActiveSection } from '../hooks/useActiveSection';
import { useSectionNavigation } from '../hooks/useSectionNavigation';

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const scrolled = useScrolled();
  const activeSection = useActiveSection(observedSections, isHome);
  const goToSection = useSectionNavigation();
  const { setOpen: setPaletteOpen } = useCommandPalette();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMenuOpen(false), [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const isActive = (item: NavItem) => {
    if (isHome) return (activeSection ?? 'top') === item.section;
    return item.section === 'projects' && location.pathname.startsWith('/projects');
  };

  const hrefFor = (item: NavItem) => {
    if (!isHome && item.route) return item.route;
    return item.section === 'top' ? '/' : `/#${item.section}`;
  };

  const onNavClick = (e: MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    setMenuOpen(false);
    if (!isHome && item.route) navigate(item.route);
    else goToSection(item.section);
  };

  const solid = scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        solid ? 'border-b border-line bg-ink-950/80 backdrop-blur-xl backdrop-saturate-150' : 'border-b border-transparent'
      }`}
    >
      <nav aria-label="Primary" className="container-page flex h-16 items-center justify-between gap-6">
        <Link
          to="/"
          onClick={(e) => {
            if (isHome) {
              e.preventDefault();
              goToSection('top');
            }
          }}
          className="group flex items-center gap-3 rounded-md"
          aria-label={`${profile.name} — home`}
        >
          <Monogram size={30} className="transition-transform duration-300 group-hover:scale-[1.04]" />
          <span className="text-[15px] font-semibold tracking-[-0.01em] text-fg">{profile.name}</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          <ul className="flex items-center gap-0.5">
            {navItems.map((item) => {
              const active = isActive(item);
              return (
                <li key={item.label}>
                  <a
                    href={hrefFor(item)}
                    onClick={(e) => onNavClick(e, item)}
                    aria-current={active ? (isHome ? 'location' : 'page') : undefined}
                    className={`relative rounded-[var(--radius-sm)] px-3 py-2 text-[13.5px] transition-colors ${
                      active ? 'text-fg' : 'text-fg-muted hover:text-fg'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 -bottom-[13px] h-px bg-accent transition-opacity duration-300 ${
                        active ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <span className="mx-2 h-5 w-px bg-line" aria-hidden="true" />

          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="flex h-9 items-center gap-2 rounded-[var(--radius-sm)] border border-line bg-white/[0.02] pr-1.5 pl-3 text-[13px] text-fg-subtle transition-colors hover:border-line-strong hover:text-fg-muted"
            aria-label="Open command palette"
            aria-keyshortcuts={isMac ? 'Meta+K' : 'Control+K'}
          >
            <Search size={14} strokeWidth={1.8} aria-hidden="true" />
            <span>Search</span>
            <span className="ml-3 flex gap-0.5">
              <Kbd>{isMac ? '⌘' : 'Ctrl'}</Kbd>
              <Kbd>K</Kbd>
            </span>
          </button>

          {resumeUrl && (
            <a href={resumeUrl} target="_blank" rel="noopener" className="btn btn-secondary btn-sm ml-2">
              <FileDown size={14} aria-hidden="true" />
              Resume
            </a>
          )}
        </div>

        <div className="flex items-center gap-1 md:hidden">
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
        <div id="mobile-menu" className="border-t border-line md:hidden">
          <ul className="container-page flex flex-col py-3">
            {navItems.map((item, i) => {
              const active = isActive(item);
              return (
                <li key={item.label} className="animate-fade-up" style={{ animationDelay: `${i * 30}ms` }}>
                  <a
                    href={hrefFor(item)}
                    onClick={(e) => onNavClick(e, item)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center justify-between border-b border-line py-3.5 text-[17px] ${
                      active ? 'text-fg' : 'text-fg-muted'
                    }`}
                  >
                    {item.label}
                    {active && <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />}
                  </a>
                </li>
              );
            })}
            {resumeUrl && (
              <li className="pt-4">
                <a href={resumeUrl} target="_blank" rel="noopener" className="btn btn-secondary w-full">
                  <FileDown size={15} aria-hidden="true" /> Resume
                </a>
              </li>
            )}
          </ul>
        </div>
      )}
    </header>
  );
}
