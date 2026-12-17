import { useMemo, type ReactNode } from 'react';
import { useNavigate } from 'react-router';
import { ArrowUpRight, Award, Compass, FileDown, GraduationCap, House, LayoutGrid, Mail, MessageSquare, Moon, Sun, User, Wrench } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../icons/BrandIcons';
import { caseStudies } from '../../data/projects';
import { profile } from '../../data/profile';
import { emailHref, resumeUrl } from '../../lib/site';
import { moreLinks } from '../../lib/navigation';
import { useSectionNavigation } from '../../hooks/useSectionNavigation';
import { useTheme } from '../../lib/theme';

export interface Command {
  id: string;
  group: 'Navigate' | 'Case studies' | 'Links' | 'Preferences';
  label: string;
  hint?: string;
  keywords?: string;
  icon: ReactNode;
  external?: boolean;
  run: () => void;
}

const iconProps = { size: 16, strokeWidth: 1.6 } as const;

const sectionIcons: Record<string, ReactNode> = {
  about: <User {...iconProps} />,
  skills: <Wrench {...iconProps} />,
  education: <GraduationCap {...iconProps} />,
  exploring: <Compass {...iconProps} />,
  contact: <MessageSquare {...iconProps} />,
};

const sectionKeywords: Record<string, string> = {
  about: 'bio introduction connect',
  skills: 'technical tools technologies stack',
  education: 'university degree cgpa',
  exploring: 'learning ai ml machine learning',
  contact: 'email reach hire',
};

function openExternal(url: string) {
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function useCommands(): Command[] {
  const navigate = useNavigate();
  const goToSection = useSectionNavigation();
  const { theme, toggleTheme } = useTheme();

  return useMemo(() => {
    const commands: Command[] = [
      { id: 'home', group: 'Navigate', label: 'Home', icon: <House {...iconProps} />, run: () => goToSection('top') },
      {
        id: 'projects-page',
        group: 'Navigate',
        label: 'Projects',
        hint: '/projects',
        keywords: 'work portfolio case studies filter',
        icon: <LayoutGrid {...iconProps} />,
        run: () => navigate('/projects'),
      },
      {
        id: 'certifications-page',
        group: 'Navigate',
        label: 'Certifications',
        hint: '/certifications',
        keywords: 'aws credly badges solutions architect cloud practitioner',
        icon: <Award {...iconProps} />,
        run: () => navigate('/certifications'),
      },
      ...moreLinks.map<Command>((link) => ({
        id: link.section,
        group: 'Navigate',
        label: link.label,
        keywords: sectionKeywords[link.section],
        icon: sectionIcons[link.section] ?? <User {...iconProps} />,
        run: () => goToSection(link.section),
      })),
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
        hint: url.replace('https://www.', ''),
        keywords: 'profile connect recruiter',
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
      commands.splice(3, 0, {
        id: 'resume-page',
        group: 'Navigate',
        label: 'Resume',
        hint: '/resume',
        keywords: 'cv pdf download',
        icon: <FileDown {...iconProps} />,
        run: () => navigate('/resume'),
      });
    }

    commands.push({
      id: 'theme',
      group: 'Preferences',
      label: theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
      keywords: 'theme appearance dark light mode',
      icon: theme === 'dark' ? <Sun {...iconProps} /> : <Moon {...iconProps} />,
      run: toggleTheme,
    });

    return commands;
  }, [navigate, goToSection, theme, toggleTheme]);
}
