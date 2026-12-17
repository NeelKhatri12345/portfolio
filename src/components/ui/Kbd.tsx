import type { ReactNode } from 'react';

export function Kbd({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <kbd
      className={`inline-flex h-5 min-w-5 items-center justify-center rounded-[4px] border border-line-strong bg-overlay/[0.03] px-1 font-mono text-[10px] text-fg-subtle ${className}`}
    >
      {children}
    </kbd>
  );
}
