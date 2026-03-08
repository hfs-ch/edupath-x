import { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { NeuralBackground } from "../three/NeuralBackground";

interface DashboardLayoutProps {
  children: ReactNode;
}

const navItems = [
  { to: "/", label: "AI Dashboard" },
  { to: "/digital-twin", label: "Digital Twin" },
  { to: "/ai-chat", label: "AI Chat" },
  { to: "/future-simulation", label: "Future Simulation" },
  { to: "/skill-radar", label: "Skill Radar" },
  { to: "/career-network", label: "Career Network" },
  { to: "/3d-explorer", label: "3D Explorer" },
];

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-slate-50">
      <NeuralBackground />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-4 lg:px-8 lg:py-6">
        <header className="mb-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <motion.div
              className="flex h-10 w-10 items-center justify-center rounded-3xl bg-gradient-to-tr from-cyan-400 via-sky-400 to-indigo-400 shadow-glow-soft"
              initial={{ scale: 0.7, opacity: 0, rotate: -14 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              <span className="font-display text-xl text-slate-950">Ξ</span>
            </motion.div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-lg tracking-[0.24em] text-slate-200">
                  EDUPATH X
                </h1>
                <span className="badge-pill border-slate-600/70 bg-slate-900/70 text-[0.65rem] uppercase tracking-widest">
                  AI PATH PLATFORM
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Explore academic futures with digital twins, simulations, and
                explainable AI.
              </p>
            </div>
          </div>
          <div className="hidden items-center gap-3 text-[0.68rem] text-slate-400 md:flex">
            <span className="badge-pill border-slate-700/80 bg-slate-950/70">
              Real‑time prediction
            </span>
            <span className="badge-pill border-slate-700/80 bg-slate-950/70">
              Digital twin simulation
            </span>
            <span className="badge-pill border-slate-700/80 bg-slate-950/70">
              Ethical AI
            </span>
          </div>
        </header>

        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <nav className="glass-panel flex w-full items-center gap-1 overflow-x-auto border-slate-800/80 bg-slate-950/50 p-1 text-[0.7rem] sm:w-auto">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  [
                    "rounded-2xl px-3 py-1.5 whitespace-nowrap transition",
                    isActive
                      ? "bg-gradient-to-r from-cyan-400 to-sky-400 text-slate-950 shadow-glow-soft"
                      : "text-slate-300 hover:bg-slate-900/80",
                  ].join(" ")
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2 text-[0.7rem] text-slate-400">
            <span className="hidden rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 text-emerald-300 sm:inline-flex">
              Live · Experimental guidance only
            </span>
            <span className="rounded-full border border-slate-700/70 bg-slate-950/70 px-2 py-0.5">
              Backend: FastAPI · Frontend: React + Tailwind + Framer Motion + Three.js
            </span>
          </div>
        </div>

        <main className="flex-1 pb-4">{children}</main>

        <footer className="mt-4 flex items-center justify-between text-[0.65rem] text-slate-500">
          <span>EduPath X · Co‑pilot for academic & career navigation.</span>
          <span className="hidden sm:inline">
            Treat recommendations as guidance, not verdicts.
          </span>
        </footer>
      </div>
    </div>
  );
}

