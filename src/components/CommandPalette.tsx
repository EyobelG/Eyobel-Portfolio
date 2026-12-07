import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Search,
  Copy,
  Check,
  Layers,
  Cpu,
  Mail,
  FileText,
  Moon,
  Sun,
  CornerDownLeft,
  Compass,
} from "lucide-react";
import { PROJECTS_DATA } from "../data";

export interface PaletteSection {
  id: string;
  label: string;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  sections: PaletteSection[];
  isDarkMode: boolean;
  onToggleTheme: () => void;
  onNavigateSection: (id: string) => void;
  onOpenProject: (projectId: string) => void;
}

interface CommandItem {
  id: string;
  group: "Quick Actions" | "Sections" | "Projects";
  title: string;
  subtitle: string;
  keywords: string;
  shortcut?: string;
  icon: React.ReactNode;
  run: () => void;
}

export default function CommandPalette({
  isOpen,
  onClose,
  sections,
  isDarkMode,
  onToggleTheme,
  onNavigateSection,
  onOpenProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedLabel(label);
      setTimeout(() => {
        setCopiedLabel(null);
        onClose();
      }, 750);
    } catch {
      onClose();
    }
  };

  const items = useMemo<CommandItem[]>(() => {
    const actions: CommandItem[] = [
      {
        id: "copy-tufts",
        group: "Quick Actions",
        title: copiedLabel === "tufts" ? "Copied egebre02@tufts.edu!" : "Copy @tufts.edu Email",
        subtitle: "egebre02@tufts.edu",
        keywords: "email copy tufts contact edu",
        shortcut: "E",
        icon: copiedLabel === "tufts" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-tufts-blue-light" />,
        run: () => copyText("egebre02@tufts.edu", "tufts"),
      },
      {
        id: "copy-gmail",
        group: "Quick Actions",
        title: copiedLabel === "gmail" ? "Copied eyobelassefa@gmail.com!" : "Copy Personal Gmail",
        subtitle: "eyobelassefa@gmail.com",
        keywords: "email copy gmail personal contact",
        icon: copiedLabel === "gmail" ? <Check className="w-4 h-4 text-emerald-400" /> : <Mail className="w-4 h-4 text-williams-gold" />,
        run: () => copyText("eyobelassefa@gmail.com", "gmail"),
      },
      {
        id: "inspect-stack",
        group: "Quick Actions",
        title: "Inspect Tech Stack & Certifications",
        subtitle: "C/C++, Go, Python, TypeScript, PyTorch, MCP, RAG",
        keywords: "tech stack skills languages frameworks certifications",
        shortcut: "S",
        icon: <Layers className="w-4 h-4 text-williams-gold" />,
        run: () => {
          onNavigateSection("skills");
          onClose();
        },
      },
      {
        id: "print-resume",
        group: "Quick Actions",
        title: "Print / Save Portfolio CV (PDF)",
        subtitle: "Opens print dialog to save a clean PDF copy",
        keywords: "resume cv download pdf print",
        shortcut: "R",
        icon: <FileText className="w-4 h-4 text-emerald-400" />,
        run: () => {
          onClose();
          setTimeout(() => window.print(), 120);
        },
      },
      {
        id: "toggle-theme",
        group: "Quick Actions",
        title: isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode",
        subtitle: "Toggle portfolio appearance",
        keywords: "theme dark light mode appearance",
        icon: isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-williams-purple" />,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
    ];

    const sectionItems: CommandItem[] = sections.map((s) => ({
      id: `sec-${s.id}`,
      group: "Sections",
      title: s.label,
      subtitle: `Jump to #${s.id}`,
      keywords: `section ${s.label} ${s.id}`,
      icon: <Compass className="w-4 h-4 text-charcoal-light" />,
      run: () => {
        onNavigateSection(s.id);
        onClose();
      },
    }));

    const projectItems: CommandItem[] = PROJECTS_DATA.map((p) => ({
      id: `proj-${p.id}`,
      group: "Projects",
      title: p.title,
      subtitle: `${p.category} · ${p.tech.slice(0, 4).join(", ")}`,
      keywords: `${p.title} ${p.category} ${p.tech.join(" ")} ${p.tags.join(" ")}`,
      icon: <Cpu className="w-4 h-4 text-williams-gold" />,
      run: () => {
        onOpenProject(p.id);
        onClose();
      },
    }));

    return [...actions, ...sectionItems, ...projectItems];
  }, [copiedLabel, isDarkMode, sections, onClose, onNavigateSection, onOpenProject, onToggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  const grouped = useMemo(() => {
    const groups: Record<string, CommandItem[]> = {};
    for (const item of filtered) {
      if (!groups[item.group]) groups[item.group] = [];
      groups[item.group].push(item);
    }
    return groups;
  }, [filtered]);

  let flatCursor = -1;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="fixed inset-0 z-[100] bg-black/65 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl border border-cream-border bg-cream-card/95 backdrop-blur-2xl shadow-2xl overflow-hidden"
          >
            {/* Search Bar */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-cream-border">
              <Search className="w-4 h-4 text-charcoal-light shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to project, copy @tufts.edu, inspect stack..."
                className="w-full bg-transparent text-sm text-charcoal placeholder:text-charcoal-light/60 focus:outline-none font-mono"
              />
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono rounded border border-cream-border text-charcoal-light">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[58vh] overflow-y-auto p-2 space-y-3">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs font-mono text-charcoal-light">
                  No matching commands or projects for "{query}".
                </div>
              ) : (
                Object.entries(grouped).map(([groupName, groupItems]) => (
                  <div key={groupName} className="space-y-1">
                    <div className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest text-charcoal-light/75 font-semibold">
                      {groupName}
                    </div>
                    {groupItems.map((item) => {
                      flatCursor += 1;
                      const idx = flatCursor;
                      const active = idx === selectedIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setSelectedIndex(idx)}
                          onClick={item.run}
                          className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                            active
                              ? "bg-williams-purple/20 border border-williams-gold/40 text-charcoal"
                              : "border border-transparent text-charcoal-light hover:bg-cream-card-sub"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="shrink-0">{item.icon}</span>
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-charcoal truncate">{item.title}</div>
                              <div className="text-[11px] font-mono text-charcoal-light/80 truncate">{item.subtitle}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {item.shortcut && (
                              <kbd className="px-1.5 py-0.5 text-[10px] font-mono rounded border border-cream-border text-charcoal-light">
                                {item.shortcut}
                              </kbd>
                            )}
                            {active && <CornerDownLeft className="w-3.5 h-3.5 text-williams-gold" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-2.5 border-t border-cream-border bg-cream-card-sub/60 flex items-center justify-between text-[10px] font-mono text-charcoal-light">
              <span>↑↓ Navigate · ↵ Select</span>
              <span>Cmd+K / Ctrl+K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
