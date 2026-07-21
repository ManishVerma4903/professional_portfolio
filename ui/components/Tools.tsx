import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

const tools = [
  "/svg/github.svg",
  "/svg/react.svg",
  "/svg/laravel.svg",
  "/svg/js.svg",
  "/svg/tailwind.svg",
  "/svg/sql.svg",
];

const coreStack = [
  {
    name: "React.js",
    desc: "React 19 / Hooks / Client State",
    badge: "Web Library",
    level: "Lvl. 92",
    icon: "https://cdn.simpleicons.org/react/61DAFB",
    color: "#61DAFB",
    border: "border-cyan-500/20",
    hoverBorder: "hover:border-cyan-400/60",
    shadowColor: "shadow-cyan-500/5",
    bgGlow: "from-cyan-500/10",
  },
  {
    name: "Next.js",
    desc: "SSG / SSR / Server Components",
    badge: "Web Framework",
    level: "Active",
    icon: "https://cdn.simpleicons.org/nextdotjs/ffffff",
    color: "#ffffff",
    border: "border-white/10",
    hoverBorder: "hover:border-white/40",
    shadowColor: "shadow-white/5",
    bgGlow: "from-white/5",
  },
  {
    name: "Laravel",
    desc: "PHP MVC / Eloquent ORM / REST APIs",
    badge: "Backend Framework",
    level: "Lvl. 90",
    icon: "https://cdn.simpleicons.org/laravel/FF2D20",
    color: "#FF2D20",
    border: "border-red-500/20",
    hoverBorder: "hover:border-red-400/60",
    shadowColor: "shadow-red-500/5",
    bgGlow: "from-red-500/10",
  },
  {
    name: "Flutter",
    desc: "iOS & Android Cross-Platform Apps",
    badge: "Mobile Framework",
    level: "Active",
    icon: "https://cdn.simpleicons.org/flutter/02569B",
    color: "#02569B",
    border: "border-sky-500/20",
    hoverBorder: "hover:border-sky-400/60",
    shadowColor: "shadow-sky-500/5",
    bgGlow: "from-sky-500/10",
  },
];

const languagesAndUtilities = [
  {
    name: "TypeScript",
    icon: "https://cdn.simpleicons.org/typescript/3178C6",
    color: "#3178C6",
    desc: "Type Safety / Dev productivity",
  },
  {
    name: "JavaScript",
    icon: "https://cdn.simpleicons.org/javascript/F7DF1E",
    color: "#F7DF1E",
    desc: "ES6+ / Async programming",
  },
  {
    name: "PHP",
    icon: "https://cdn.simpleicons.org/php/777BB4",
    color: "#777BB4",
    desc: "Hypertext Preprocessor",
  },
  {
    name: "Dart",
    icon: "https://cdn.simpleicons.org/dart/0175C2",
    color: "#0175C2",
    desc: "Object-oriented mobile lang",
  },
  {
    name: "Tailwind CSS",
    icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4",
    color: "#06B6D4",
    desc: "Utility-First Styling",
  },
  {
    name: "Motion",
    icon: "https://cdn.simpleicons.org/framer/0055FF",
    color: "#0055FF",
    desc: "Framer Motion Animations",
  },
  {
    name: "PostgreSQL",
    icon: "https://cdn.simpleicons.org/postgresql/4169E1",
    color: "#4169E1",
    desc: "Advanced SQL Database",
  },
  {
    name: "SQL",
    icon: "https://cdn.simpleicons.org/sqlite/003B57",
    color: "#4479A1",
    desc: "Relational Queries",
  },
];

const workflowTools = [
  {
    name: "VS Code",
    desc: "Primary Editor",
    icon: "https://cdn.simpleicons.org/visualstudiocode/007ACC",
    image: "/svg/vsCode.svg",
    color: "#007ACC",
  },
  {
    name: "Git",
    desc: "Version Control",
    icon: "https://cdn.simpleicons.org/git/F05032",
    color: "#F05032",
  },
  {
    name: "GitHub",
    desc: "Collaboration",
    icon: "https://cdn.simpleicons.org/github/ffffff",
    color: "#ffffff",
  },
  {
    name: "Postman",
    desc: "API Client & Testing",
    icon: "https://cdn.simpleicons.org/postman/FF6C37",
    color: "#FF6C37",
  },
];

const specialtyCategories = [
  {
    id: "frontend",
    name: "Web UI",
    desc: "Responsive Design, HTML5 & CSS3, and motion-driven interfaces.",
    stat: "95%",
  },
  {
    id: "backend",
    name: "APIs & Core",
    desc: "MVC Architecture, secure Authentication, and REST Integrations.",
    stat: "90%",
  },
  {
    id: "mobile",
    name: "Apps",
    desc: "Building lightweight cross-platform mobile apps with Flutter & Dart.",
    stat: "85%",
  },
];

const aiTools = [
  {
    name: "Antigravity",
    desc: "AI Coding Agent by Google DeepMind",
    icon: "https://cdn.simpleicons.org/google/886FBF",
    color: "#886FBF",
  },
  {
    name: "Gemini",
    desc: "Multimodal AI by Google",
    icon: "https://cdn.simpleicons.org/googlegemini/8E75B2",
    color: "#8E75B2",
  },
];

function Tools() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(specialtyCategories[0]);
  const [hoveredCore, setHoveredCore] = useState<number | null>(null);

  // Lock body scroll when popup is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <div className="bg-[var(--card-bg)] rounded-xl p-5 font-sans relative overflow-hidden">
        <h1 className="text-lg font-bold font-[Orbitron] flex items-center gap-2">
          Stack I Use to Ship
          <motion.span
            animate={{
              y: [0, -3, 0],
              rotate: [0, 4, -4, 0],
              x: [0, 1.5, -1.5, 0],
            }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="inline-block cursor-grab active:cursor-grabbing text-xl select-none"
            whileHover={{ scale: 1.2, rotate: 12 }}
          >
            🚢
          </motion.span>
        </h1>

        <div className="flex group relative mt-5">
          {/* ICON GRID */}
          <div className="flex flex-wrap gap-3 pr-8">
            {tools.map((icon, index) => (
              <div
                key={index}
                className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 shadow-lg rounded-lg flex items-center justify-center 
                transition-all duration-300 
                hover:scale-110 hover:bg-white/20 hover:shadow-xl cursor-pointer"
              >
                <img src={icon} alt="tool" className="w-6 h-6" />
              </div>
            ))}
          </div>

          {/* SLIDE PANEL */}
          <div
            onClick={() => setIsOpen(true)}
            className="absolute top-0 right-0 h-full 
            w-8 group-hover:w-10 bg-white/5 hover:bg-white/10 cursor-pointer
            backdrop-blur-xl border-l border-white/20 hover:border-white/30
            transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] 
            overflow-hidden flex items-center justify-center"
          >
            <span className="text-[10px] text-zinc-500 font-bold tracking-widest uppercase transition-all group-hover:text-zinc-200 group-hover:scale-110">
              ➔
            </span>
          </div>
        </div>
      </div>

      {/* POPUP MODAL */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-lg"
            />

            {/* Modal Content Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 30 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="relative w-full max-w-7xl bg-[#111116] border border-white/15 rounded-3xl p-6 md:p-10 shadow-[0_0_80px_rgba(100,100,255,0.06)] z-10 overflow-hidden select-none"
            >
              {/* Animated Background Gradient Orbs */}
              <motion.div
                animate={{ x: [0, 20, 0], y: [0, -15, 0] }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -top-20 -left-20 w-72 h-72 bg-violet-500/15 rounded-full blur-[100px] pointer-events-none"
              />
              <motion.div
                animate={{ x: [0, -20, 0], y: [0, 15, 0] }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-20 -right-20 w-72 h-72 bg-emerald-400/15 rounded-full blur-[100px] pointer-events-none"
              />
              <motion.div
                animate={{ x: [0, 10, 0], y: [0, 10, 0] }}
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 bg-blue-500/12 rounded-full blur-[80px] pointer-events-none"
              />

              {/* Modal Header */}
              <div className="flex justify-between items-start mb-8 relative z-10">
                <div>
                  <h1 className="text-2xl md:text-3xl font-black font-[Orbitron] tracking-tight text-white uppercase leading-tight">
                    My Tech Stack <span className="text-zinc-600">//</span>{" "}
                    <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-pink-500 bg-clip-text text-transparent">
                      Build With Love.
                    </span>
                  </h1>
                  <p className="text-[11px] text-zinc-400 mt-2 font-medium">
                    Technologies, languages, and tools I ship products with.
                  </p>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-9 h-9 rounded-full border border-white/15 bg-zinc-800/60 backdrop-blur-sm hover:bg-zinc-700/60 flex items-center justify-center text-zinc-300 hover:text-white transition-colors cursor-pointer text-sm"
                >
                  ✕
                </button>
              </div>

              {/* Bento Grid Content */}
              <div className="space-y-5 max-h-[80vh] overflow-y-auto pr-1.5 relative z-10">
                {/* TOP ROW: CORE STACK & LANGUAGES */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  {/* Left: Core Stack */}
                  <div className="lg:col-span-7 space-y-3">
                    <h2 className="text-[10px] font-bold text-zinc-300 uppercase tracking-[0.2em]">
                      Core Stack
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {coreStack.map((core, idx) => (
                        <motion.div
                          key={idx}
                          onMouseEnter={() => setHoveredCore(idx)}
                          onMouseLeave={() => setHoveredCore(null)}
                          className={`bg-[#16161b] border ${core.border} ${core.hoverBorder} rounded-2xl p-5 flex flex-col justify-between h-44 relative group/card transition-all duration-500 cursor-pointer overflow-hidden`}
                          style={{
                            boxShadow:
                              hoveredCore === idx
                                ? `0 0 15px ${core.color}20, 0 0 30px ${core.color}10, inset 0 0 15px ${core.color}05`
                                : "0 0 0 transparent",
                          }}
                        >
                          {/* Animated corner glow on hover */}
                          <div
                            className={`absolute -bottom-10 -left-10 w-32 h-32 rounded-full blur-[50px] pointer-events-none transition-opacity duration-500 ${hoveredCore === idx ? "opacity-20" : "opacity-0"}`}
                            style={{ backgroundColor: core.color }}
                          />

                          <div className="flex justify-between items-start relative z-10">
                            <motion.div
                              whileHover={{ rotate: 8 }}
                              className="w-12 h-12 bg-zinc-800/50 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/10"
                            >
                              <img
                                src={core.icon}
                                alt={core.name}
                                className="w-7 h-7 object-contain"
                              />
                            </motion.div>
                            <span className="text-[7px] bg-white/8 text-zinc-300 border border-white/15 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider backdrop-blur-sm">
                              {core.badge}
                            </span>
                          </div>
                          <div className="relative z-10">
                            <h3 className="text-xl font-bold text-zinc-100 mt-3 font-[Orbitron]">
                              {core.name}
                            </h3>
                            <p className="text-[10px] text-zinc-400 mt-1">
                              {core.desc}
                            </p>
                          </div>
                          <div className="flex justify-between items-center border-t border-white/8 pt-2 mt-2 text-[9px] relative z-10">
                            <span className="text-zinc-500">Status</span>
                            <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                              {core.level}
                              <motion.span
                                animate={{ opacity: [1, 0.3, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="w-1.5 h-1.5 rounded-full bg-emerald-500"
                              />
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Right: Languages & Utilities */}
                  <div className="lg:col-span-5 space-y-3">
                    <h2 className="text-[10px] font-bold text-zinc-300 uppercase tracking-[0.2em]">
                      Languages & Utilities
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {languagesAndUtilities.map((util, idx) => (
                        <div
                          key={idx}
                          className="bg-[#16161b] border border-white/8 hover:border-white/25 p-3 rounded-xl flex items-center gap-3 transition-all duration-500 group/util relative overflow-hidden cursor-pointer"
                          style={{ ["--neon-color" as string]: util.color }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.boxShadow = `0 0 12px ${util.color}18, 0 0 24px ${util.color}0a`)
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.boxShadow = "none")
                          }
                        >
                          {/* Subtle left accent line */}
                          <div
                            className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full opacity-0 group-hover/util:opacity-100 transition-opacity duration-300"
                            style={{ backgroundColor: util.color }}
                          />
                          <div className="w-9 h-9 bg-zinc-800/50 rounded-lg flex items-center justify-center flex-shrink-0 border border-white/10 ml-1">
                            <img
                              src={util.icon}
                              alt={util.name}
                              className="w-4.5 h-4.5 object-contain"
                            />
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-[11px] font-bold text-zinc-200 font-[Orbitron]">
                              {util.name}
                            </h4>
                            <p className="text-[8px] text-zinc-400 truncate">
                              {util.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* AI Tools sub-section */}
                    <h2 className="text-[10px] font-bold text-zinc-300 uppercase tracking-[0.2em] mt-3">
                      AI Tools
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {aiTools.map((ai, idx) => (
                        <div
                          key={idx}
                          className="bg-[#16161b] border border-white/8 hover:border-white/25 p-3 rounded-xl flex items-center gap-3 transition-all duration-500 group/ai relative overflow-hidden cursor-pointer"
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.boxShadow = `0 0 12px ${ai.color}18, 0 0 24px ${ai.color}0a`)
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.boxShadow = "none")
                          }
                        >
                          <div
                            className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full opacity-0 group-hover/ai:opacity-100 transition-opacity duration-300"
                            style={{ backgroundColor: ai.color }}
                          />
                          <div className="w-9 h-9 bg-zinc-800/50 rounded-lg flex items-center justify-center flex-shrink-0 border border-white/10 ml-1">
                            <img
                              src={ai.icon}
                              alt={ai.name}
                              className="w-4.5 h-4.5 object-contain"
                            />
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-[11px] font-bold text-zinc-200 font-[Orbitron]">
                              {ai.name}
                            </h4>
                            <p className="text-[8px] text-zinc-400 truncate">
                              {ai.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* BOTTOM ROW: WORKFLOW + SPECIALTY */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-1">
                  {/* Left: Workflow Tools */}
                  <div className="lg:col-span-7 space-y-3">
                    <h2 className="text-[10px] font-bold text-zinc-300 uppercase tracking-[0.2em]">
                      Utils & Workflow
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {workflowTools.map((tool, idx) => (
                        <div
                          key={idx}
                          className="bg-[#16161b] border border-white/8 hover:border-white/25 p-3 rounded-xl flex flex-col justify-between h-24 transition-all duration-500 cursor-pointer group/tool relative overflow-hidden"
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.boxShadow = `0 0 12px ${tool.color}18, 0 0 24px ${tool.color}0a`)
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.boxShadow = "none")
                          }
                        >
                          {/* Bottom glow on hover */}
                          <div
                            className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-8 rounded-full blur-[20px] opacity-0 group-hover/tool:opacity-30 transition-opacity duration-300 pointer-events-none"
                            style={{ backgroundColor: tool.color }}
                          />
                          <div className="w-8 h-8 bg-zinc-800/50 rounded-lg flex items-center justify-center border border-white/10 relative z-10">
                            <img
                              src={tool.image ?? tool.icon}
                              alt={tool.name}
                              className="w-4 h-4 object-contain"
                            />
                          </div>
                          <div className="relative z-10">
                            <h4 className="text-[10px] font-bold text-zinc-200">
                              {tool.name}
                            </h4>
                            <p className="text-[7px] text-zinc-400 mt-0.5">
                              {tool.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: Specialty Focus Switcher */}
                  <div className="lg:col-span-5 space-y-3">
                    <h2 className="text-[10px] font-bold text-zinc-300 uppercase tracking-[0.2em]">
                      Specialties & Focus
                    </h2>

                    <div className="bg-[#16161b] border border-white/8 rounded-xl p-4 h-[96px] flex flex-col justify-between overflow-hidden">
                      {/* Tabs Bar */}
                      <div className="flex gap-1.5 border-b border-white/8 pb-1.5">
                        {specialtyCategories.map((cat) => (
                          <button
                            key={cat.id}
                            onClick={() => setActiveTab(cat)}
                            className={`px-2 py-0.5 rounded-md text-[8px] font-bold tracking-wider uppercase transition-all cursor-pointer relative ${
                              activeTab.id === cat.id
                                ? "bg-white/10 text-zinc-100 border border-white/10"
                                : "text-zinc-500 hover:text-zinc-300"
                            }`}
                          >
                            {cat.name}
                          </button>
                        ))}
                      </div>

                      {/* Tab Content */}
                      <div className="flex-1 flex items-center mt-1.5">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={activeTab.id}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.15 }}
                            className="flex justify-between items-center gap-3 w-full"
                          >
                            <p className="text-[9px] text-zinc-300 leading-relaxed line-clamp-2">
                              {activeTab.desc}
                            </p>
                            <div className="flex flex-col items-center gap-0.5 flex-shrink-0">
                              <span className="text-sm font-black text-white font-[Orbitron]">
                                {activeTab.stat}
                              </span>
                              <span className="text-[6px] text-zinc-500 uppercase tracking-widest">
                                Focus
                              </span>
                            </div>
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Tools;
