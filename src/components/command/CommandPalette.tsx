import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowUpRight, CornerDownLeft, Search } from 'lucide-react';
import { useCommandPalette } from './CommandPaletteContext';
import { useCommands, type Command } from './useCommands';
import { Kbd } from '../ui/Kbd';

function matches(command: Command, query: string) {
  if (!query) return true;
  const haystack = `${command.label} ${command.hint ?? ''} ${command.keywords ?? ''} ${command.group}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((term) => haystack.includes(term));
}

export function CommandPalette() {
  const { open, setOpen } = useCommandPalette();
  if (!open) return null;
  return <CommandPaletteDialog onClose={() => setOpen(false)} />;
}

function CommandPaletteDialog({ onClose }: { onClose: () => void }) {
  const commands = useCommands();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const listboxId = `${baseId}-listbox`;

  const results = useMemo(() => commands.filter((c) => matches(c, query.trim())), [commands, query]);
  const groups = useMemo(() => {
    const map = new Map<string, { command: Command; index: number }[]>();
    results.forEach((command, index) => {
      const list = map.get(command.group) ?? [];
      list.push({ command, index });
      map.set(command.group, list);
    });
    return [...map.entries()];
  }, [results]);

  // Focus management + scroll lock
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    inputRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => setActiveIndex(0), [query]);

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  const execute = (command: Command | undefined) => {
    if (!command) return;
    onClose();
    // Run after the dialog unmounts so focus restoration doesn't fight navigation scroll.
    requestAnimationFrame(() => command.run());
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const count = results.length;
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        if (count) setActiveIndex((i) => (i + 1) % count);
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (count) setActiveIndex((i) => (i - 1 + count) % count);
        break;
      case 'Home':
        if (count) {
          e.preventDefault();
          setActiveIndex(0);
        }
        break;
      case 'End':
        if (count) {
          e.preventDefault();
          setActiveIndex(count - 1);
        }
        break;
      case 'Enter':
        e.preventDefault();
        execute(results[activeIndex]);
        break;
      case 'Escape':
        e.preventDefault();
        onClose();
        break;
      case 'Tab':
        // The input is the only focusable element; keep focus inside the dialog.
        e.preventDefault();
        break;
    }
  };

  const activeId = results[activeIndex] ? `${baseId}-opt-${results[activeIndex].id}` : undefined;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh] sm:pt-[16vh]" onKeyDown={onKeyDown}>
      <div className="absolute inset-0 bg-ink-950/70 backdrop-blur-[2px] animate-[fade-up_0.2s_ease-out_both]" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="relative w-full max-w-[560px] overflow-hidden rounded-[var(--radius-lg)] border border-line-strong bg-ink-850 shadow-[0_30px_80px_-20px_var(--color-shadow),0_0_0_1px_rgb(79_140_255/0.06)] animate-[fade-up_0.25s_var(--ease-out-soft)_both]"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search size={16} strokeWidth={1.8} className="shrink-0 text-fg-subtle" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listboxId}
            aria-activedescendant={activeId}
            aria-autocomplete="list"
            aria-label="Search pages and links"
            placeholder="Search pages, projects and links…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-14 w-full bg-transparent text-[15px] text-fg placeholder:text-fg-subtle focus:outline-none"
            autoComplete="off"
            spellCheck={false}
          />
          <Kbd className="hidden sm:inline-flex">Esc</Kbd>
        </div>

        <div ref={listRef} id={listboxId} role="listbox" aria-label="Commands" className="max-h-[min(60vh,420px)] overflow-y-auto p-2 [scrollbar-width:thin]">
          {results.length === 0 && (
            <p className="px-3 py-10 text-center text-sm text-fg-subtle" role="status">
              No results for “{query}”
            </p>
          )}
          {groups.map(([group, items]) => (
            <div key={group} role="group" aria-labelledby={`${baseId}-${group}`} className="mb-1 last:mb-0">
              <div id={`${baseId}-${group}`} className="px-3 pt-2.5 pb-1.5 font-mono text-[10.5px] tracking-[0.14em] text-fg-subtle uppercase">
                {group}
              </div>
              {items.map(({ command, index }) => {
                const active = index === activeIndex;
                return (
                  <div
                    key={command.id}
                    id={`${baseId}-opt-${command.id}`}
                    role="option"
                    aria-selected={active}
                    data-index={index}
                    onMouseMove={() => setActiveIndex(index)}
                    onClick={() => execute(command)}
                    className={`group flex cursor-pointer items-center gap-3 rounded-[var(--radius-sm)] px-3 py-2.5 text-sm transition-colors ${
                      active ? 'bg-overlay/[0.06] text-fg' : 'text-fg-muted'
                    }`}
                  >
                    <span
                      className={`flex size-7 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border transition-colors ${
                        active ? 'border-accent/40 bg-accent-faint text-accent-soft' : 'border-line bg-overlay/[0.02] text-fg-subtle'
                      }`}
                    >
                      {command.icon}
                    </span>
                    <span className="min-w-0 flex-1 truncate">
                      {command.label}
                      {command.hint && <span className="ml-2 text-fg-subtle">{command.hint}</span>}
                    </span>
                    {command.external && <ArrowUpRight size={14} className="shrink-0 text-fg-subtle" aria-label="Opens in a new tab" />}
                    {active && <CornerDownLeft size={14} className="shrink-0 text-fg-subtle" aria-hidden="true" />}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 font-mono text-[11px] text-fg-subtle">
          <span className="flex items-center gap-1.5">
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd> navigate
          </span>
          <span className="flex items-center gap-1.5">
            <Kbd>↵</Kbd> open
          </span>
          <span className="ml-auto flex items-center gap-1.5">
            <Kbd>esc</Kbd> close
          </span>
        </div>
      </div>
    </div>
  );
}
