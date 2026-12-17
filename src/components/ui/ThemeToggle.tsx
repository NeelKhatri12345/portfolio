import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../lib/theme';

export function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <button type="button" onClick={toggleTheme} aria-label={label} title={label} className={`relative overflow-hidden ${className}`}>
      <Sun
        size={16}
        strokeWidth={1.8}
        aria-hidden="true"
        className={`absolute transition-all duration-300 ease-(--ease-out-soft) ${theme === 'dark' ? 'rotate-0 opacity-100' : '-rotate-90 scale-50 opacity-0'}`}
      />
      <Moon
        size={16}
        strokeWidth={1.8}
        aria-hidden="true"
        className={`absolute transition-all duration-300 ease-(--ease-out-soft) ${theme === 'light' ? 'rotate-0 opacity-100' : 'rotate-90 scale-50 opacity-0'}`}
      />
    </button>
  );
}
