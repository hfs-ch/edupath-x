import { useState, FormEvent } from "react";
import type { BranchName, EduPathRequest, GradesInput } from "../api/types";

interface StudentProfileFormProps {
  onAnalyze: (payload: EduPathRequest) => void;
  loading: boolean;
}

const defaultGrades: GradesInput = {
  gender: "Male",
  age: 21,
  note_20: 15,
  moy_langues1: 13,
  moy_compnum: 13,
  moy_poo: 12,
  moy_si_bd1: 13,
  moy_progsys1: 12,
  moy_reseaux1: 13,
  moy_outilsdev1: 13,
  java: 12,
  python: 14,
  moy_langues2: 13,
  moy_compcult: 13,
  moy_mathsappliq: 13,
  moy_outilsdev2: 13,
  moy_si_bd2: 13,
  moy_approchesci: 13,
  moy_reseaux2: 13,
};

export function StudentProfileForm({ onAnalyze, loading }: StudentProfileFormProps) {
  const [grades, setGrades] = useState<GradesInput>(defaultGrades);
  const [engagementLevel, setEngagementLevel] = useState(4);
  const [interests, setInterests] = useState("AI, Cyber Security");
  const [skills, setSkills] = useState("Python, Linux, React");
  const [preferredBranch, setPreferredBranch] = useState<BranchName | "">("AI");
  const [environment, setEnvironment] = useState("Remote‑friendly, modern tech company");

  const updateGrade = (field: keyof GradesInput, value: number | string) => {
    setGrades((prev) => ({
      ...prev,
      [field]:
        field === "gender"
          ? (value as any)
          : typeof value === "string"
          ? Number.parseFloat(value || "0")
          : value,
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const payload: EduPathRequest = {
      student_id: null,
      grades,
      engagement: {
        engagement_level: engagementLevel,
        interests: interests
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        skills: skills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        preferred_branch: preferredBranch || null,
        environment: environment || null,
      },
    };

    onAnalyze(payload);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-panel flex h-full flex-col gap-4 p-5 lg:p-6"
    >
      <div className="panel-header">
        <div>
          <p className="panel-title">Student Digital Twin</p>
          <h2 className="font-display text-xl text-slate-50">
            Input your academic fingerprint
          </h2>
        </div>
        <span className="badge-pill">Step 1 · Profile</span>
      </div>

      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-1">
            <label className="mb-1 block text-xs text-slate-400">Gender</label>
            <select
              className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-50 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
              value={grades.gender}
              onChange={(e) => updateGrade("gender", e.target.value)}
            >
              <option value="Female">Female</option>
              <option value="Male">Male</option>
            </select>
          </div>
          <div className="col-span-1">
            <label className="mb-1 block text-xs text-slate-400">Age</label>
            <input
              type="number"
              min={16}
              max={60}
              value={grades.age}
              onChange={(e) => updateGrade("age", e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-50 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
            />
          </div>
          <div className="col-span-2">
            <label className="mb-1 block text-xs text-slate-400">
              Global Grade (/20)
            </label>
            <input
              type="number"
              min={0}
              max={20}
              step={0.1}
              value={grades.note_20}
              onChange={(e) => updateGrade("note_20", e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-50 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs md:grid-cols-3">
          <GradeInput
            label="S5 · Languages"
            value={grades.moy_langues1}
            onChange={(v) => updateGrade("moy_langues1", v)}
          />
          <GradeInput
            label="S5 · Computer Skills"
            value={grades.moy_compnum}
            onChange={(v) => updateGrade("moy_compnum", v)}
          />
          <GradeInput
            label="S5 · OOP"
            value={grades.moy_poo}
            onChange={(v) => updateGrade("moy_poo", v)}
          />
          <GradeInput
            label="S5 · Systems & DB"
            value={grades.moy_si_bd1}
            onChange={(v) => updateGrade("moy_si_bd1", v)}
          />
          <GradeInput
            label="S5 · System Programming"
            value={grades.moy_progsys1}
            onChange={(v) => updateGrade("moy_progsys1", v)}
          />
          <GradeInput
            label="S5 · Networks"
            value={grades.moy_reseaux1}
            onChange={(v) => updateGrade("moy_reseaux1", v)}
          />
          <GradeInput
            label="S5 · Dev Tools"
            value={grades.moy_outilsdev1}
            onChange={(v) => updateGrade("moy_outilsdev1", v)}
          />
          <GradeInput
            label="S6 · Java"
            value={grades.java}
            onChange={(v) => updateGrade("java", v)}
          />
          <GradeInput
            label="S6 · Python"
            value={grades.python}
            onChange={(v) => updateGrade("python", v)}
          />
          <GradeInput
            label="S6 · Languages"
            value={grades.moy_langues2}
            onChange={(v) => updateGrade("moy_langues2", v)}
          />
          <GradeInput
            label="S6 · Cultural"
            value={grades.moy_compcult}
            onChange={(v) => updateGrade("moy_compcult", v)}
          />
          <GradeInput
            label="S6 · Applied Maths"
            value={grades.moy_mathsappliq}
            onChange={(v) => updateGrade("moy_mathsappliq", v)}
          />
          <GradeInput
            label="S6 · Dev Tools"
            value={grades.moy_outilsdev2}
            onChange={(v) => updateGrade("moy_outilsdev2", v)}
          />
          <GradeInput
            label="S6 · Systems & DB"
            value={grades.moy_si_bd2}
            onChange={(v) => updateGrade("moy_si_bd2", v)}
          />
          <GradeInput
            label="S6 · Scientific"
            value={grades.moy_approchesci}
            onChange={(v) => updateGrade("moy_approchesci", v)}
          />
          <GradeInput
            label="S6 · Networks"
            value={grades.moy_reseaux2}
            onChange={(v) => updateGrade("moy_reseaux2", v)}
          />
        </div>

        <div className="mt-1 grid grid-cols-1 gap-3 text-xs md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs text-slate-400">
              Engagement Level (1–5)
            </label>
            <input
              type="range"
              min={1}
              max={5}
              value={engagementLevel}
              onChange={(e) => setEngagementLevel(Number(e.target.value))}
              className="w-full accent-cyan-400"
            />
            <p className="mt-1 text-[0.7rem] text-slate-400">
              {engagementLevel <= 2
                ? "Exploring · needs structure and support."
                : engagementLevel === 3
                ? "Steady · can handle moderate challenge."
                : "High‑energy · ready for ambitious paths."}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="mb-1 block text-xs text-slate-400">
                Preferred Branch
              </label>
              <select
                value={preferredBranch}
                onChange={(e) =>
                  setPreferredBranch(e.target.value as BranchName | "")
                }
                className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-xs text-slate-50 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
              >
                <option value="">No strong preference</option>
                <option value="AI">AI</option>
                <option value="Cyber Security">Cyber Security</option>
                <option value="Development">Development</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-400">
                Environment
              </label>
              <input
                type="text"
                value={environment}
                onChange={(e) => setEnvironment(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-xs text-slate-50 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                placeholder="e.g. startup, research lab"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 text-xs md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs text-slate-400">
              Interests (comma‑separated)
            </label>
            <textarea
              rows={2}
              value={interests}
              onChange={(e) => setInterests(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-xs text-slate-50 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-slate-400">
              Skills you want to grow (comma‑separated)
            </label>
            <textarea
              rows={2}
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-xs text-slate-50 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
            />
          </div>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between gap-3">
        <p className="max-w-xs text-[0.7rem] text-slate-500">
          EduPath X will create a digital twin of your academic profile, simulate
          futures across branches, and highlight why each path makes sense.
        </p>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-sky-500 px-5 py-2 text-xs font-semibold text-slate-950 shadow-glow-soft transition hover:brightness-110 disabled:cursor-wait disabled:opacity-60"
        >
          {loading ? "Analyzing…" : "Run AI Simulation"}
        </button>
      </div>
    </form>
  );
}

interface GradeInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
}

function GradeInput({ label, value, onChange }: GradeInputProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="block text-[0.65rem] text-slate-400">{label}</label>
      <input
        type="number"
        min={0}
        max={20}
        step={0.5}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-2.5 py-1.5 text-[0.7rem] text-slate-50 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
      />
    </div>
  );
}

