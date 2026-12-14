import React, { useState, useEffect } from "react";
import {
  User,
  BookOpen,
  Cpu,
  Layers,
  GraduationCap,
  Wrench,
  Mail,
  Linkedin,
  Github,
  MapPin,
  ExternalLink,
  Copy,
  Check,
  ChevronRight,
  Menu,
  X,
  FileText,
  Network,
  ArrowUpRight,
  Award,
  BookMarked,
  Sun,
  Moon,
  Camera,
  GitPullRequest,
  Plane,
  Search,
  Pause,
  Play
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import { Typewriter, ScrambleText, BlurWords, ShinyText } from "./components/TextEffects";

import MathLab from "./components/MathLab";
import ProjectGrid from "./components/ProjectGrid";
import OpenSourceSection from "./components/OpenSourceSection";
import GitHubGraph from "./components/GitHubGraph";
import VisitorDistance from "./components/VisitorDistance";
import ArchitectureDiagrams from "./components/ArchitectureDiagrams";
import PublicationsSection from "./components/PublicationsSection";
import ExperienceTimeline from "./components/ExperienceTimeline";
import SkillsGrid from "./components/SkillsGrid";
import InteractivePortrait from "./components/InteractivePortrait";
import OriginSection, { FlightRoute } from "./components/OriginSection";
import FlowFieldBackground from "./components/FlowFieldBackground";
import AccentPicker from "./components/AccentPicker";
import BackgroundTexture from "./components/BackgroundTexture";
import CommandPalette from "./components/CommandPalette";

const HeroPolyhedronMesh = React.lazy(() => import("./components/three/HeroPolyhedronMesh"));
import PersonalChatbot from "./components/PersonalChatbot";
import PhotoGallery from "./components/PhotoGallery";
import ScrollProgressBar from "./components/ScrollProgressBar";
import VantaBackground from "./components/VantaBackground";

function BrandLogo({ size = "large" }: { size?: "small" | "large" }) {
  const containerClasses = size === "large" 
    ? "w-14 h-14 rounded-2xl bg-zinc-200/40 dark:bg-white/10 border border-zinc-400/30 dark:border-white/20 shadow-[inset_0_1px_3px_rgba(255,255,255,0.4),0_8px_16px_rgba(0,0,0,0.06)] flex items-center justify-center text-zinc-800 dark:text-zinc-100 font-serif font-bold text-2xl backdrop-blur-md shrink-0"
    : "w-9 h-9 rounded-xl bg-zinc-200/40 dark:bg-white/10 border border-zinc-400/30 dark:border-white/20 shadow-[inset_0_1px_3px_rgba(255,255,255,0.4),0_4px_8px_rgba(0,0,0,0.06)] flex items-center justify-center text-zinc-800 dark:text-zinc-100 font-serif font-bold text-base backdrop-blur-md shrink-0";
  return (
    <div className={containerClasses}>
      EG
    </div>
  );
}

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem("eyobel_theme") !== "light";
  });
  const [activeSection, setActiveSection] = useState<string>("about");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [heroTyped, setHeroTyped] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [skillsStaticView, setSkillsStaticView] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.remove("light-theme");
      localStorage.setItem("eyobel_theme", "dark");
    } else {
      document.documentElement.classList.add("light-theme");
      localStorage.setItem("eyobel_theme", "light");
    }
  }, [isDarkMode]);

  const sections = [
    { id: "about", label: "Prologue", icon: User },
    { id: "origin", label: "Ethiopia -> Medford", icon: Plane },
    { id: "mathlab", label: "Math Lab (Chip-Firing)", icon: Network },
    { id: "publications", label: "Publications", icon: BookOpen },
    { id: "projects", label: "CS Artifacts", icon: Cpu },
    { id: "opensource", label: "Open Source", icon: GitPullRequest },
    { id: "architecture", label: "System Architecture", icon: Layers },
    { id: "timeline", label: "Teaching & Experience", icon: GraduationCap },
    { id: "skills", label: "Skills & Certifications", icon: Wrench },
    { id: "photos", label: "Through My Lens", icon: Camera },
    { id: "contact", label: "Connect", icon: Mail }
  ];

  // Active section tracker on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
      setMobileMenuOpen(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row relative">
      <BackgroundTexture />
      <ScrollProgressBar />
      {/* MOBILE MENU HEADER */}
      <header className="lg:hidden sticky top-0 z-40 bg-zinc-100/70 dark:bg-zinc-950/75 backdrop-blur-xl text-charcoal px-5 py-4 flex items-center justify-between border-b border-cream-border shadow-md">
        <div className="flex items-center space-x-2.5">
          <BrandLogo size="small" />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif text-base font-bold tracking-tight text-charcoal">Eyobel Gebre</h1>
              <a
                href="https://github.com/EyobelG"
                target="_blank"
                rel="noreferrer"
                className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
                title="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
            <p className="text-[10px] text-zinc-500 dark:text-zinc-400 font-mono uppercase tracking-wider font-semibold">Tufts CS • Williams Math</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            className="p-2 rounded-lg hover:bg-zinc-200/50 dark:hover:bg-white/10 transition-all text-charcoal border border-cream-border/60"
            title="Command Palette (Cmd+K)"
            aria-label="Open Command Palette"
          >
            <Search className="w-4 h-4 text-williams-gold" />
          </button>
          <AccentPicker placement="bottom" />
          <button
            id="btn-mobile-theme-toggle"
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-lg hover:bg-zinc-200/50 dark:hover:bg-white/10 transition-all text-charcoal border border-cream-border/60"
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDarkMode ? <Sun className="w-5 h-5 text-zinc-400" /> : <Moon className="w-5 h-5 text-zinc-600" />}
          </button>
          <button
            id="btn-mobile-menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-lg hover:bg-zinc-200/50 dark:hover:bg-white/10 transition-all text-charcoal"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* MOBILE DRAWER NAVIGATION */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden fixed top-[69px] left-0 right-0 bg-zinc-100/95 dark:bg-zinc-950/95 backdrop-blur-xl text-charcoal z-35 border-b border-cream-border shadow-xl"
          >
            <nav className="p-4 space-y-1">
              {sections.map((sect) => {
                const Icon = sect.icon;
                const isActive = activeSection === sect.id;
                return (
                  <button
                    key={sect.id}
                    id={`mobile-nav-${sect.id}`}
                    onClick={() => scrollToSection(sect.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-mono transition-all ${
                      isActive
                        ? "bg-zinc-200/80 dark:bg-white/10 text-zinc-900 dark:text-white font-bold border border-zinc-300/40 dark:border-white/10 shadow-sm"
                        : "text-zinc-500 dark:text-zinc-400 hover:bg-zinc-200/40 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white"
                    }`}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <ScrambleText text={sect.label} trigger="hover" speed={22} revealEvery={1} />
                  </button>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LEFT STATIC SIDEBAR (Desktop) */}
      <aside className="hidden lg:flex w-80 xl:w-96 bg-zinc-100/50 dark:bg-zinc-950/65 backdrop-blur-2xl text-charcoal flex-col justify-between p-8 xl:p-10 sticky top-0 h-screen border-r border-cream-border shadow-2xl shrink-0 z-10 overflow-y-auto">
        <div className="space-y-8">
          {/* Brand/Identity */}
          <div className="flex items-center space-x-4">
            <BrandLogo size="large" />
            <div>
              <h1 className="font-serif text-xl xl:text-2xl font-bold tracking-tight text-charcoal leading-tight">
                <ShinyText duration={5}>Eyobel Gebre</ShinyText>
              </h1>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-mono uppercase tracking-widest font-semibold mt-0.5">
                Tufts CS • Williams Math
              </p>
              <div className="flex items-center space-x-2 mt-1.5">
                <a
                  href="https://github.com/EyobelG"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center space-x-1 text-[11px] font-mono text-zinc-500 dark:text-zinc-400 hover:text-tufts-blue-light transition-colors"
                  title="GitHub Profile"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span className="underline decoration-dotted">EyobelG</span>
                </a>
                <span className="text-zinc-300 dark:text-zinc-700 text-xs">•</span>
                <a
                  href="https://www.linkedin.com/in/eyobelgebre"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center space-x-1 text-[11px] font-mono text-zinc-500 dark:text-zinc-400 hover:text-tufts-blue-light transition-colors"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span className="underline decoration-dotted">eyobelgebre</span>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Bios Card */}
          <div className="bg-zinc-200/40 dark:bg-zinc-900/45 rounded-2xl p-5 border border-zinc-300/30 dark:border-white/5 space-y-3.5 shadow-sm">
            <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed font-sans">
              Former boarding school math teacher, currently a <strong>Master's in Computer Science</strong> candidate at <strong>Tufts University</strong>.
            </p>
            <div className="space-y-1.5 text-xs text-zinc-500 dark:text-zinc-400 font-mono">
              <div className="flex items-center space-x-2">
                <MapPin className="w-3.5 h-3.5 text-tufts-blue-light" />
                <span>Medford, MA, USA</span>
              </div>
              <VisitorDistance />
            </div>
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl border border-cream-border bg-cream-card/70 hover:border-williams-gold/50 text-xs font-mono text-charcoal-light hover:text-charcoal transition-colors"
              title="Open Command Palette (Cmd+K)"
            >
              <span className="inline-flex items-center gap-2">
                <Search className="w-3.5 h-3.5 text-williams-gold" />
                <span>Command Menu</span>
              </span>
              <kbd className="px-1.5 py-0.5 text-[10px] rounded border border-cream-border">⌘K</kbd>
            </button>
          </div>

          {/* TABLE OF CONTENTS NAVIGATION */}
          <nav className="space-y-1 pt-2">
            {sections.map((sect) => {
              const Icon = sect.icon;
              const isActive = activeSection === sect.id;
              return (
                <motion.button
                  key={sect.id}
                  id={`side-nav-${sect.id}`}
                  onClick={() => scrollToSection(sect.id)}
                  whileHover={{ x: isActive ? 8 : 4 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-mono transition-colors ${
                    isActive
                      ? "bg-zinc-200/80 dark:bg-white/10 text-zinc-900 dark:text-white font-bold border border-zinc-300/40 dark:border-white/15 shadow-sm translate-x-2"
                      : "text-zinc-500 dark:text-zinc-400 hover:bg-zinc-200/40 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <ScrambleText text={sect.label} trigger="hover" speed={22} revealEvery={1} />
                  </div>
                  <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isActive ? "rotate-90 text-zinc-900 dark:text-white" : "opacity-30"}`} />
                </motion.button>
              );
            })}
          </nav>
        </div>

        {/* Desktop Sidebar Footer with Social Links */}
        <div className="space-y-4 pt-6 border-t border-cream-border">
          <div className="flex items-center justify-center space-x-3">
            <AccentPicker />
            <motion.button
              id="btn-desktop-theme-toggle"
              onClick={() => setIsDarkMode(!isDarkMode)}
              whileHover={{ scale: 1.12, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              className="p-2.5 rounded-full bg-zinc-200/40 dark:bg-white/5 hover:bg-zinc-200/80 dark:hover:bg-white/15 text-charcoal transition-colors border border-cream-border cursor-pointer flex items-center justify-center"
              title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-zinc-400" /> : <Moon className="w-4 h-4" />}
            </motion.button>
            <motion.button
              onClick={() => {
                window.location.href = "mailto:" + "eyobelassefa" + "@" + "gmail.com";
              }}
              whileHover={{ scale: 1.12, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="p-2.5 rounded-full bg-zinc-200/40 dark:bg-white/5 hover:bg-zinc-200/80 dark:hover:bg-white/15 text-charcoal transition-colors border border-cream-border cursor-pointer"
              title="Mail"
            >
              <Mail className="w-4 h-4" />
            </motion.button>
            <motion.a
              href="https://www.linkedin.com/in/eyobelgebre"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.12, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="p-2.5 rounded-full bg-zinc-200/40 dark:bg-white/5 hover:bg-zinc-200/80 dark:hover:bg-white/15 text-charcoal transition-colors border border-cream-border flex items-center justify-center"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </motion.a>
            <motion.a
              href="https://github.com/EyobelG"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.12, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="p-2.5 rounded-full bg-zinc-200/40 dark:bg-white/5 hover:bg-zinc-200/80 dark:hover:bg-white/15 text-charcoal transition-colors border border-cream-border flex items-center justify-center"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </motion.a>
          </div>
          <div className="text-center text-[10px] text-zinc-500 dark:text-zinc-400 font-mono">
            © {new Date().getFullYear()} Eyobel Gebre. All rights reserved.
          </div>
        </div>
      </aside>

      {/* RIGHT EDITORIAL CANVAS */}
      <main className="flex-1 overflow-x-hidden">
        {/* Banner Highlight Container */}
        <div className="relative bg-gradient-to-br from-[#0A0A0F] via-[#0F0D1B] to-[#0A0A0F] [.light-theme_&]:from-zinc-200/50 [.light-theme_&]:via-zinc-100/30 [.light-theme_&]:to-zinc-50/25 border-b border-cream-border py-12 px-6 lg:px-10 xl:px-14 overflow-hidden">
          {/* Flow-field particle drift beneath the Hero */}
          <div className="absolute inset-0 pointer-events-none opacity-65">
            <FlowFieldBackground />
          </div>
          {/* Subtle Obsidian / Electric Violet ambient light wash */}
          <div
            className="absolute -top-24 right-1/3 w-96 h-96 rounded-full pointer-events-none opacity-25 blur-3xl"
            style={{ background: "radial-gradient(circle, rgba(124,58,237,0.45), transparent 70%)" }}
          />
          {/* Micro Geometric Accents */}
          <div className="absolute -bottom-10 left-10 w-48 h-48 rounded-full border border-zinc-300/15 dark:border-white/5 pointer-events-none" />

          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Narrative + Interactive 3D Polyhedron Lockup */}
            <div className="lg:col-span-7 space-y-5">
              <motion.span
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center space-x-2 px-3.5 py-1 bg-williams-purple/10 dark:bg-williams-purple/20 text-williams-purple dark:text-williams-gold font-mono text-[10px] font-bold rounded-full uppercase tracking-widest border border-williams-purple/25 dark:border-williams-gold/30 shadow-sm"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <ScrambleText text="Seeking Summer 2027 Internships, Co-ops & Full-Time Roles" trigger="mount" delay={450} speed={24} revealEvery={1} />
              </motion.span>

              {/* Headline + Interactive 3D Polyhedron Mesh side-by-side */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 xl:gap-6">
                <div className="flex-1 min-w-0 space-y-4">
                  <h2 className="font-serif text-3xl sm:text-4xl xl:text-[2.75rem] text-charcoal font-bold tracking-tight leading-[1.12] text-balance">
                    <Typewriter
                      lines={["Bridging Rigorous Mathematics ", "with High-Performance Systems"]}
                      speed={38}
                      startDelay={450}
                      caretClassName="bg-williams-gold"
                      onDone={() => setHeroTyped(true)}
                    />
                  </h2>
                  {heroTyped ? (
                    <BlurWords
                      as="p"
                      trigger="mount"
                      stagger={0.022}
                      text="Hi, I'm Eyobel. I design virtual machines, optimize low-level systems, and build full-stack solutions driven by advanced combinatorial graphs. Let's explore my artifacts below."
                      className="text-sm sm:text-base text-charcoal-light max-w-xl leading-relaxed"
                    />
                  ) : (
                    <p aria-hidden className="text-sm sm:text-base text-charcoal-light max-w-xl leading-relaxed opacity-0 select-none">
                      Hi, I'm Eyobel. I design virtual machines, optimize low-level systems, and build full-stack solutions driven by advanced combinatorial graphs. Let's explore my artifacts below.
                    </p>
                  )}
                </div>

                {/* Interactive 60fps Three.js / R3F Wireframe Icosahedron Graph Mesh */}
                <div className="self-center sm:self-center">
                  <React.Suspense
                    fallback={
                      <div className="w-[200px] h-[200px] sm:w-[220px] sm:h-[220px] xl:w-[244px] xl:h-[244px] rounded-full bg-williams-purple/5 border border-williams-purple/15" />
                    }
                  >
                    <HeroPolyhedronMesh />
                  </React.Suspense>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <motion.button
                  id="btn-hero-connect"
                  onClick={() => scrollToSection("contact")}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="px-5 py-2.5 bg-williams-purple hover:bg-williams-purple/90 text-white font-mono text-xs font-semibold rounded-lg shadow-sm border border-williams-gold/30 transition-colors"
                >
                  Contact Me
                </motion.button>
                <motion.button
                  id="btn-hero-mathlab"
                  onClick={() => scrollToSection("mathlab")}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="group px-5 py-2.5 border border-cream-border bg-cream-card/90 hover:bg-cream-card-sub text-charcoal font-mono text-xs transition-colors rounded-lg flex items-center space-x-1.5"
                >
                  <span>Play Chip-Firing Lab</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-williams-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.button>
              </div>
            </div>

            {/* Right Interactive Portrait Column */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end w-full">
              <InteractivePortrait />
            </div>
          </div>
        </div>

        {/* SECTIONS WRAPPER */}
        <div className="max-w-5xl mx-auto px-6 lg:px-12 xl:px-16 py-12 space-y-24">
          
          {/* SECTION 1: PROLOGUE */}
          <section id="about" className="scroll-mt-24 space-y-8">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-xl bg-zinc-500/5 border border-zinc-500/10 flex items-center justify-center text-zinc-500 dark:text-zinc-400">
                <User className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-tufts-blue-light font-bold"><ScrambleText text="Section 01" revealEvery={1} /></span>
                <h3 className="font-serif text-2xl lg:text-3xl font-semibold text-charcoal tracking-tight leading-tight">
                  <BlurWords text="Academic &amp; Professional Prologue" />
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              {/* Detailed Narrative */}
              <div className="md:col-span-8 space-y-4 text-sm text-charcoal-light leading-relaxed">
                <p>
                  As a former boarding school math teacher at elite institutions such as EF Academy Pasadena and Northfield Mount Hermon, I spent years transforming abstract, challenging theories like <strong>Linear Algebra</strong> and <strong>Multivariable Calculus</strong> into engaging, intuitive systems for students.
                </p>
                <p>
                  Today, I am applying that same systems-level clarity and mathematical precision to low-level computer science. As a <strong>CS Master's candidate at Tufts University</strong>, I specialize in systems programming, virtual architectures, and compiler-level optimization.
                </p>
                <p>
                  In the summer of 2021, I was selected to join the prestigious <strong>SMALL REU</strong> at Williams College, where I worked with Prof. Ralph Morrison to co-author <strong>four research papers</strong> on divisor theory, circulant graphs, and higher graph gonality, published in journals such as the <i>Australasian Journal of Combinatorics</i>.
                </p>
                <p>
                  I am currently seeking <strong>Software Engineering, AI Engineering, or Quantitative Research intern and co-op roles for Summer 2027</strong>, and am fully prepared to relocate anywhere in the United States.
                </p>
              </div>

              {/* Core metrics / Stats column */}
              <div className="md:col-span-4 bg-cream-card rounded-3xl p-6 border-2 border-white/10 space-y-4 shadow-xl">
                <h5 className="font-mono text-[10px] font-bold uppercase text-charcoal-light tracking-wider">Fast Profiling Details</h5>
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] text-charcoal-light font-mono block">AI &amp; ML PERFORMANCE</span>
                    <button
                      type="button"
                      onClick={() => scrollToSection("projects")}
                      className="text-left text-xl font-serif font-bold text-tufts-blue-light hover:underline cursor-pointer"
                    >
                      Top-3 ML · 100% AI 201
                    </button>
                  </div>
                  <div>
                    <span className="text-[10px] text-charcoal-light font-mono block">UPSTREAM OPEN SOURCE</span>
                    <button
                      type="button"
                      onClick={() => scrollToSection("opensource")}
                      className="text-left text-sm font-mono font-semibold text-emerald-600 dark:text-emerald-300 hover:underline cursor-pointer"
                    >
                      4 Merged PRs (career-ops, Apache Comet)
                    </button>
                  </div>
                  <div>
                    <span className="text-[10px] text-charcoal-light font-mono block">CO-AUTHORED PUBLICATIONS</span>
                    <span className="text-sm font-sans font-semibold text-charcoal">4 Peer Papers · Williams BA / Tufts MS</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-charcoal-light font-mono block">SYSTEMS ARTIFACTS</span>
                    <span className="text-xs font-mono font-semibold text-zinc-700 dark:text-zinc-200 bg-zinc-200/50 dark:bg-zinc-800/60 border border-zinc-300 dark:border-zinc-700/50 px-2 py-0.5 rounded-lg">32-bit VM (33x Speedup)</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-charcoal-light font-mono block">HYBRID AI HACKATHON</span>
                    <button
                      type="button"
                      onClick={() => scrollToSection("projects")}
                      className="text-left text-sm font-mono font-semibold text-williams-purple dark:text-williams-gold hover:underline cursor-pointer"
                    >
                      Paperwork Navigator · #BuildHybridAI 2026 (Web + iOS)
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 1B: ADDIS ABABA TO MEDFORD */}
          <section id="origin" className="scroll-mt-24 border-t border-cream-border/60 pt-16 space-y-6">
            <div className="flex items-center space-x-4 mb-2">
              <div className="w-10 h-10 rounded-xl bg-zinc-500/5 border border-zinc-500/10 flex items-center justify-center text-tufts-blue-light">
                <Plane className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-tufts-blue-light font-bold"><ScrambleText text="Section 01B" revealEvery={1} /></span>
                <h3 className="font-serif text-2xl lg:text-3xl font-semibold text-charcoal tracking-tight leading-tight flex flex-wrap items-center gap-y-1">
                  <BlurWords text="Addis Ababa, Ethiopia" />
                  <FlightRoute />
                  <BlurWords text="Medford, MA" />
                </h3>
              </div>
            </div>
            <OriginSection />
          </section>

          {/* SECTION 2: INTERACTIVE MATH LAB */}
          <section id="mathlab" className="scroll-mt-24 border-t border-cream-border/60 pt-16 space-y-6">
            <div className="flex items-center space-x-4 mb-2">
              <div className="w-10 h-10 rounded-xl bg-zinc-500/5 border border-zinc-500/10 flex items-center justify-center text-zinc-500 dark:text-zinc-400">
                <Network className="w-5 h-5 text-zinc-400" />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-bold"><ScrambleText text="Section 02" revealEvery={1} /></span>
                <h3 className="font-serif text-2xl lg:text-3xl font-semibold text-charcoal tracking-tight leading-tight">
                  <BlurWords text="Math Sandbox: Graph Chip-Firing Game" />
                </h3>
              </div>
            </div>
            
            <MathLab />
          </section>

          {/* SECTION 3: PUBLICATIONS */}
          <section id="publications" className="scroll-mt-24 border-t border-cream-border/60 pt-16">
            <PublicationsSection />
          </section>

          {/* SECTION 4: PROJECTS */}
          <section id="projects" className="scroll-mt-24 border-t border-cream-border/60 pt-16 space-y-6">
            <div className="flex items-center space-x-4 mb-2">
              <div className="w-10 h-10 rounded-xl bg-zinc-500/5 border border-zinc-500/10 flex items-center justify-center text-zinc-500 dark:text-zinc-400">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-tufts-blue-light font-bold"><ScrambleText text="Section 04" revealEvery={1} /></span>
                <h3 className="font-serif text-2xl lg:text-3xl font-semibold text-charcoal tracking-tight leading-tight">
                  <BlurWords text="Computer Science &amp; Systems Artifacts" />
                </h3>
              </div>
            </div>
            
            <ProjectGrid />
          </section>

          {/* SECTION 4A: OPEN SOURCE CONTRIBUTIONS */}
          <section id="opensource" className="scroll-mt-24 border-t border-cream-border/60 pt-16 space-y-6">
            <div className="flex items-center space-x-4 mb-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
                <GitPullRequest className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-500 font-bold"><ScrambleText text="Upstream Code" revealEvery={1} /></span>
                <h3 className="font-serif text-2xl lg:text-3xl font-semibold text-charcoal tracking-tight leading-tight">
                  <BlurWords text="Open Source Contributions" />
                </h3>
              </div>
            </div>

            <GitHubGraph />
            <OpenSourceSection />
          </section>

          {/* SECTION 4B: SYSTEM ARCHITECTURE */}
          <section id="architecture" className="scroll-mt-24 border-t border-cream-border/60 pt-16 space-y-6">
            <div className="flex items-center space-x-4 mb-2">
              <div className="w-10 h-10 rounded-xl bg-zinc-500/5 border border-zinc-500/10 flex items-center justify-center text-zinc-500 dark:text-zinc-400">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-tufts-blue-light font-bold">System Design</span>
                <h3 className="font-serif text-2xl lg:text-3xl font-semibold text-charcoal tracking-tight leading-tight">
                  System Architecture
                </h3>
              </div>
            </div>
            <p className="text-sm text-charcoal-light max-w-2xl">
              Five diagrams, each drawing one real decision from a shipped project - not a component-tree inventory.
            </p>
            <ArchitectureDiagrams />
          </section>

          {/* SECTION 5: TIMELINE */}
          <section id="timeline" className="scroll-mt-24 border-t border-cream-border/60 pt-16 space-y-6">
            <div className="relative h-40 -mt-4 mb-2 rounded-2xl overflow-hidden flex items-center px-6">
              <VantaBackground />
              <div className="relative flex items-center space-x-4">
                <div className="w-10 h-10 rounded-xl bg-tufts-blue/5 border border-tufts-blue/10 flex items-center justify-center text-tufts-blue">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400 font-bold"><ScrambleText text="Section 05" revealEvery={1} /></span>
                  <h3 className="font-serif text-2xl lg:text-3xl font-semibold text-charcoal tracking-tight leading-tight">
                    <BlurWords text="Chronological Journey &amp; Pedagogy" />
                  </h3>
                </div>
              </div>
            </div>

            <div className="relative">
              <ExperienceTimeline />
            </div>
          </section>

          {/* SECTION 6: SKILLS */}
          <section id="skills" className="scroll-mt-24 border-t border-cream-border/60 pt-16 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-xl bg-zinc-500/5 border border-zinc-500/10 flex items-center justify-center text-zinc-500 dark:text-zinc-400">
                  <Wrench className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-tufts-blue-light font-bold"><ScrambleText text="Section 06" revealEvery={1} /></span>
                  <h3 className="font-serif text-2xl lg:text-3xl font-semibold text-charcoal tracking-tight leading-tight">
                    <BlurWords text="Skill Set &amp; Professional Accreditations" />
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSkillsStaticView((prev) => !prev)}
                aria-pressed={skillsStaticView}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl font-mono text-[11px] font-semibold border transition-all cursor-pointer ${
                  skillsStaticView
                    ? "bg-williams-purple text-white dark:text-williams-gold border-williams-gold/30 shadow-sm"
                    : "bg-cream-card text-charcoal-light border-cream-border hover:text-charcoal hover:bg-cream-card-sub"
                }`}
                title={skillsStaticView ? "Resume marquee motion" : "Pause motion and show all skills at once"}
              >
                {skillsStaticView ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                <span>{skillsStaticView ? "Resume Marquee" : "Static View"}</span>
              </button>
            </div>

            <SkillsGrid staticView={skillsStaticView} />
          </section>

          {/* SECTION 7: PHOTOS */}
          <section id="photos" className="scroll-mt-24 border-t border-cream-border/60 pt-16 space-y-6">
            <div className="flex items-center space-x-4 mb-2">
              <div className="w-10 h-10 rounded-xl bg-williams-purple/5 border border-williams-purple/10 flex items-center justify-center text-williams-purple dark:text-williams-purple-light">
                <Camera className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-tufts-blue-light font-bold"><ScrambleText text="Section 07" revealEvery={1} /></span>
                <h3 className="font-serif text-2xl lg:text-3xl font-semibold text-charcoal tracking-tight leading-tight">
                  <BlurWords text="Through My Lens" />
                </h3>
              </div>
            </div>

            <PhotoGallery />
          </section>

          {/* SECTION 8: CONNECT */}
          <section id="contact" className="scroll-mt-24 border-t border-cream-border/60 pt-16 space-y-8">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-xl bg-zinc-500/5 border border-zinc-500/10 flex items-center justify-center text-zinc-500 dark:text-zinc-400">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-tufts-blue-light font-bold"><ScrambleText text="Section 08" revealEvery={1} /></span>
                <h3 className="font-serif text-2xl lg:text-3xl font-semibold text-charcoal tracking-tight leading-tight">
                  <BlurWords text="Contact Me" />
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Left explanation info */}
              <div className="md:col-span-5 space-y-4">
                <p className="text-sm text-charcoal-light leading-relaxed">
                  I am highly responsive to industry proposals, research inquiries, and computational discussions. 
                  Reach out using any of the direct coordinates on the right or click to copy.
                </p>

                <div className="p-4 bg-cream-card rounded-2xl border-2 border-cream-border space-y-2 shadow-lg">
                  <span className="font-mono text-[10px] uppercase text-charcoal-light font-bold block">Current Location</span>
                  <p className="text-sm text-charcoal font-medium flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-tufts-blue" />
                    Medford, Massachusetts • US (Relocation OK)
                  </p>
                </div>
              </div>

              {/* Right coordinates grid */}
              <div className="md:col-span-7 space-y-3">
                {/* Email item */}
                <motion.div whileHover={{ y: -3 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="flex items-center justify-between p-4 bg-cream-card border-2 border-cream-border rounded-2xl shadow-lg hover:border-zinc-400/30 dark:hover:border-white/20 hover:bg-cream-card-sub transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 bg-zinc-200/50 dark:bg-white/5 text-zinc-600 dark:text-zinc-300 border border-zinc-300 dark:border-white/10 rounded-xl">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-charcoal-light block">Primary Email</span>
                      <button
                        onClick={() => {
                          window.location.href = "mailto:" + "eyobelassefa" + "@" + "gmail.com";
                        }}
                        className="text-sm font-sans font-semibold text-charcoal hover:text-zinc-500 dark:hover:text-zinc-400 transition-all text-left flex items-center gap-1 cursor-pointer"
                      >
                        eyobelassefa <span className="text-zinc-500 dark:text-zinc-400 font-mono text-xs">[at]</span> gmail <span className="text-zinc-500 dark:text-zinc-400 font-mono text-xs">[dot]</span> com
                      </button>
                    </div>
                  </div>
                  <button
                    id="btn-copy-email"
                    onClick={() => copyToClipboard("eyobelassefa@gmail.com")}
                    className="p-1.5 rounded-lg hover:bg-cream-card-sub text-charcoal-light hover:text-charcoal transition-all cursor-pointer"
                    title="Copy to clipboard"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </motion.div>

                {/* Tufts Email item */}
                <motion.div whileHover={{ y: -3 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="flex items-center justify-between p-4 bg-cream-card border-2 border-cream-border rounded-2xl shadow-lg hover:border-zinc-400/30 dark:hover:border-white/20 hover:bg-cream-card-sub transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 bg-tufts-blue/20 text-tufts-blue border border-tufts-blue/30 rounded-xl">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-charcoal-light block">Academic Email</span>
                      <button
                        onClick={() => {
                          window.location.href = "mailto:" + "egebre02" + "@" + "tufts.edu";
                        }}
                        className="text-sm font-sans font-semibold text-charcoal hover:text-tufts-blue transition-all text-left flex items-center gap-1 cursor-pointer"
                      >
                        egebre02 <span className="text-tufts-blue font-mono text-xs">[at]</span> tufts <span className="text-tufts-blue font-mono text-xs">[dot]</span> edu
                      </button>
                    </div>
                  </div>
                  <button
                    id="btn-copy-tufts"
                    onClick={() => copyToClipboard("egebre02@tufts.edu")}
                    className="p-1.5 rounded-lg hover:bg-cream-card-sub text-charcoal-light hover:text-charcoal transition-all cursor-pointer"
                    title="Copy to clipboard"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </motion.div>

                {/* LinkedIn item */}
                <motion.div whileHover={{ y: -3 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="flex items-center justify-between p-4 bg-cream-card border-2 border-cream-border rounded-2xl shadow-lg hover:border-zinc-400/30 dark:hover:border-white/20 hover:bg-cream-card-sub transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 bg-tufts-blue/20 text-tufts-blue border border-tufts-blue/30 rounded-xl">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-charcoal-light block">LinkedIn Network</span>
                      <a
                        href="https://www.linkedin.com/in/eyobelgebre"
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-sans font-semibold text-charcoal hover:text-tufts-blue transition-all flex items-center gap-1"
                      >
                        linkedin.com/in/eyobelgebre
                        <ExternalLink className="w-3 h-3 opacity-60" />
                      </a>
                    </div>
                  </div>
                </motion.div>

                {/* GitHub item */}
                <motion.div whileHover={{ y: -3 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="flex items-center justify-between p-4 bg-cream-card border-2 border-cream-border rounded-2xl shadow-lg hover:border-zinc-400/30 dark:hover:border-white/20 hover:bg-cream-card-sub transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 bg-zinc-200/50 dark:bg-white/5 text-zinc-600 dark:text-zinc-300 border border-zinc-300 dark:border-white/10 rounded-xl">
                      <Github className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-charcoal-light block">GitHub Profile</span>
                      <a
                        href="https://github.com/EyobelG"
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-sans font-semibold text-charcoal hover:text-zinc-500 dark:hover:text-zinc-400 transition-all flex items-center gap-1"
                      >
                        github.com/EyobelG
                        <ExternalLink className="w-3 h-3 opacity-60" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

        </div>
      </main>
      <PersonalChatbot />
      <CommandPalette
        isOpen={cmdOpen}
        onClose={() => setCmdOpen(false)}
        sections={sections.map(({ id, label }) => ({ id, label }))}
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode((prev) => !prev)}
        onNavigateSection={(id) => {
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        }}
        onOpenProject={(projectId) => {
          document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
          window.dispatchEvent(new CustomEvent("eyobel:open-project", { detail: projectId }));
        }}
      />
    </div>
  );
}
