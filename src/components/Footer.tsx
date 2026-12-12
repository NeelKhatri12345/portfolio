import { Link } from 'react-router';
import { Monogram } from './icons/BrandIcons';
import { profile } from '../data/profile';
import { getContactLinks } from '../lib/site';
import { isMac, useCommandPalette } from './command/CommandPaletteContext';
import { Kbd } from './ui/Kbd';

export function Footer() {
  const links = getContactLinks();
  const { setOpen } = useCommandPalette();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Monogram size={26} />
          <p className="text-[13px] text-fg-subtle">
            © {year} {profile.name}. Designed and built from scratch.
          </p>
        </div>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] text-fg-muted">
          <li>
            <Link to="/projects" className="transition-colors hover:text-fg">
              Projects
            </Link>
          </li>
          <li>
            <Link to="/certifications" className="transition-colors hover:text-fg">
              Certifications
            </Link>
          </li>
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className="transition-colors hover:text-fg"
                {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="hidden md:block">
            <button type="button" onClick={() => setOpen(true)} className="flex items-center gap-1.5 transition-colors hover:text-fg">
              <Kbd>{isMac ? '⌘' : 'Ctrl'}</Kbd>
              <Kbd>K</Kbd>
              <span className="ml-1">Quick navigation</span>
            </button>
          </li>
        </ul>
      </div>
    </footer>
  );
}
