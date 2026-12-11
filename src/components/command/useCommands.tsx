import { useMemo, type ReactNode } from 'react';
import { useNavigate } from 'react-router';
import { ArrowUpRight, Briefcase, FileDown, FolderGit2, House, LayoutGrid, Mail, MessageSquare, User } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../icons/BrandIcons';
import { caseStudies } from '../../data/projects';
import { profile } from '../../data/profile';
import { emailHref, resumeUrl } from '../../lib/site';
import { useSectionNavigation } from '../../hooks/useSectionNavigation';

export interface Command {
  id: string;
  group: 'Navigate' | 'Case studies' | 'Links';
  label: string;
  hint?: string;
  keywords?: string;
  icon: ReactNode;
  external?: boolean;
  run: () => void;
}

const iconProps = { size: 16, strokeWidth: 1.6 } as const;

function openExternal(url: string) {
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function useCommands(): Command[] {
  const navigate = useNavigate();
  const goToSection = useSectionNavigation();

  return useMemo(() => {
    const commands: Command[] = [
      { id: 'home', group: 'Navigate', label: 'Home', icon: <House {...iconProps} />, run: () => goToSection('top') },
      {
        id: 'projects-section',
        group: 'Navigate',
        label: 'Featured projects',
        keywords: 'work portfolio',
        icon: <FolderGit2 {...iconProps} />,
        run: () => goToSection('projects'),
      },
      {
        id: 'projects-page',
        group: 'Navigate',
        label: 'All projects',
        hint: '/projects',
        keywords: 'work list filter',
        icon: <LayoutGrid {...iconProps} />,
        run: () => navigate('/projects'),
      },
      {
        id: 'about',
        group: 'Navigate',
        label: 'About',
        keywords: 'skills bio',
        icon: <User {...iconProps} />,
        run: () => goToSection('about'),
      },
      {
        id: 'experience',
        group: 'Navigate',
        label: 'Experience',
        keywords: 'internship certifications education aws',
        icon: <Briefcase {...iconProps} />,
        run: () => goToSection('experience'),
      },
      {
        id: 'contact',
        group: 'Navigate',
        label: 'Contact',
        keywords: 'email reach hire',
        icon: <MessageSquare {...iconProps} />,
        run: () => goToSection('contact'),
      },
      ...caseStudies.map<Command>((p) => ({
        id: `case-${p.slug}`,
        group: 'Case studies',
        label: p.shortTitle,
        hint: p.tagline,
        keywords: p.tags.join(' '),
        icon: <ArrowUpRight {...iconProps} />,
        run: () => navigate(`/projects/${p.slug}`),
      })),
    ];

    if (profile.githubUrl) {
      const url = profile.githubUrl;
      commands.push({
        id: 'github',
        group: 'Links',
        label: 'GitHub',
        hint: url.replace('https://', ''),
        keywords: 'code repositories',
        icon: <GitHubIcon size={15} />,
        external: true,
        run: () => openExternal(url),
      });
    }
    if (profile.linkedinUrl) {
      const url = profile.linkedinUrl;
      commands.push({
        id: 'linkedin',
        group: 'Links',
        label: 'LinkedIn',
        icon: <LinkedInIcon size={15} />,
        external: true,
        run: () => openExternal(url),
      });
    }
    if (emailHref && profile.email) {
      const href = emailHref;
      commands.push({
        id: 'email',
        group: 'Links',
        label: 'Send an email',
        hint: profile.email,
        keywords: 'mail contact',
        icon: <Mail {...iconProps} />,
        run: () => {
          window.location.href = href;
        },
      });
    }
    if (resumeUrl) {
      const url = resumeUrl;
      commands.push({
        id: 'resume',
        group: 'Links',
        label: 'Resume',
        hint: 'PDF',
        keywords: 'cv download',
        icon: <FileDown {...iconProps} />,
        external: true,
        run: () => openExternal(url),
      });
    }

    return commands;
  }, [navigate, goToSection]);
}
