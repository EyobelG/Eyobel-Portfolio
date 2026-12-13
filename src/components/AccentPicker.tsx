import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Palette, Check, Sparkles, Grid3x3, Mountain, Waves, Ban } from "lucide-react";

const ACCENTS: { id: string; label: string; swatch: [string, string] }[] = [
  { id: "violet", label: "Violet / Gold", swatch: ["#8b5cf6", "#fbbf24"] },
  { id: "cyan", label: "Cyan / Magenta", swatch: ["#06b6d4", "#e879f9"] },
  { id: "emerald", label: "Emerald / Amber", swatch: ["#10b981", "#facc15"] },
  { id: "crimson", label: "Crimson / Orange", swatch: ["#e11d48", "#fb923c"] },
];

export type BackgroundTextureId = "none" | "grain" | "grid" | "topo" | "mesh";

const TEXTURES: { id: BackgroundTextureId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "none", label: "None (Solid)", icon: Ban },
  { id: "grain", label: "Film Grain", icon: Sparkles },
  { id: "grid", label: "Blueprint Grid", icon: Grid3x3 },
  { id: "topo", label: "Topographic", icon: Mountain },
  { id: "mesh", label: "Ambient Mesh", icon: Waves },
];

const TEXTURE_STORAGE_KEY = "eyobel_bg_texture";
const ACCENT_STORAGE_KEY = "eyobel_accent";
const SYNC_EVENT = "eyobel:appearance-sync";

function getInitialTexture(): BackgroundTextureId {
  const saved = localStorage.getItem(TEXTURE_STORAGE_KEY);
  if (saved === "none" || saved === "grain" || saved === "grid" || saved === "topo" || saved === "mesh") {
    return saved;
  }
  return "none";
}

interface AccentPickerProps {
  /** Popover direction: "top" for bottom-docked desktop sidebar, "bottom" for top mobile header. */
  placement?: "top" | "bottom";
}

/** Accent-color swatch and background texture picker; persists choices on <html>. */
export default function AccentPicker({ placement = "top" }: AccentPickerProps) {
  const [accent, setAccent] = useState<string>(() => localStorage.getItem(ACCENT_STORAGE_KEY) || "violet");
  const [texture, setTexture] = useState<BackgroundTextureId>(getInitialTexture);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (accent === "violet") {
      document.documentElement.removeAttribute("data-accent");
    } else {
      document.documentElement.setAttribute("data-accent", accent);
    }
    localStorage.setItem(ACCENT_STORAGE_KEY, accent);
  }, [accent]);

  useEffect(() => {
    document.documentElement.setAttribute("data-texture", texture);
    localStorage.setItem(TEXTURE_STORAGE_KEY, texture);
  }, [texture]);

  useEffect(() => {
    const onSync = (e: Event) => {
      const detail = (e as CustomEvent<{ accent?: string; texture?: BackgroundTextureId }>).detail;
      if (detail?.accent) setAccent(detail.accent);
      if (detail?.texture) setTexture(detail.texture);
    };
    window.addEventListener(SYNC_EVENT, onSync);
    return () => window.removeEventListener(SYNC_EVENT, onSync);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const handleSelectAccent = (nextAccent: string) => {
    setAccent(nextAccent);
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { accent: nextAccent } }));
  };

  const handleSelectTexture = (nextTexture: BackgroundTextureId) => {
    setTexture(nextTexture);
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { texture: nextTexture } }));
  };

  const popoverPosition =
    placement === "bottom"
      ? "top-full mt-2 right-0"
      : "bottom-full mb-2 left-1/2 -translate-x-1/2";

  return (
    <div className="relative" ref={ref}>
      <motion.button
        id="btn-accent-picker"
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.12, rotate: 15 }}
        whileTap={{ scale: 0.9 }}
        className="p-2.5 rounded-full bg-zinc-200/40 dark:bg-white/5 hover:bg-zinc-200/80 dark:hover:bg-white/15 text-charcoal transition-colors border border-cream-border cursor-pointer flex items-center justify-center"
        title="Palette & background texture"
        aria-label="Palette & background texture"
        aria-expanded={open}
      >
        <Palette className="w-4 h-4" />
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: placement === "bottom" ? -6 : 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: placement === "bottom" ? -6 : 6, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className={`absolute ${popoverPosition} z-50 w-52 bg-cream-card border border-cream-border rounded-xl shadow-2xl p-3 space-y-3`}
          >
            <div>
              <p className="text-[10px] font-mono uppercase tracking-wider text-charcoal-light mb-2">
                Accent Palette
              </p>
              <div className="flex items-center justify-between gap-2">
                {ACCENTS.map((a) => (
                  <button
                    key={a.id}
                    id={`btn-accent-${a.id}`}
                    onClick={() => handleSelectAccent(a.id)}
                    title={a.label}
                    aria-label={a.label}
                    aria-pressed={accent === a.id}
                    className={`w-8 h-8 rounded-full overflow-hidden border-2 transition-transform hover:scale-110 cursor-pointer ${
                      accent === a.id ? "border-charcoal scale-110" : "border-cream-border"
                    }`}
                    style={{ background: `linear-gradient(135deg, ${a.swatch[0]} 50%, ${a.swatch[1]} 50%)` }}
                  />
                ))}
              </div>
            </div>

            <div className="border-t border-cream-border pt-2.5">
              <p className="text-[10px] font-mono uppercase tracking-wider text-charcoal-light mb-1.5">
                Background Texture
              </p>
              <div className="space-y-1">
                {TEXTURES.map((t) => {
                  const Icon = t.icon;
                  const active = texture === t.id;
                  return (
                    <button
                      key={t.id}
                      id={`btn-texture-${t.id}`}
                      onClick={() => handleSelectTexture(t.id)}
                      aria-pressed={active}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-sans transition-colors cursor-pointer ${
                        active
                          ? "bg-williams-purple/15 text-charcoal font-semibold border border-williams-purple/30"
                          : "text-charcoal-light hover:bg-zinc-200/40 dark:hover:bg-white/5 hover:text-charcoal border border-transparent"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Icon className="w-3.5 h-3.5 opacity-80" />
                        <span>{t.label}</span>
                      </span>
                      {active && <Check className="w-3.5 h-3.5 text-williams-gold" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
