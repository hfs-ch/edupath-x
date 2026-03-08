import type { ExplanationBundle } from "../api/types";

interface ExplainabilityPanelProps {
  data: ExplanationBundle | null;
}

export function ExplainabilityPanel({ data }: ExplainabilityPanelProps) {
  if (!data) {
    return (
      <div className="glass-panel h-full p-5 lg:p-6">
        <div className="panel-header">
          <div>
            <p className="panel-title">Ethical AI & Transparency</p>
            <h2 className="font-display text-xl text-slate-50">
              Understand the &quot;why&quot;
            </h2>
          </div>
        </div>
        <p className="mt-3 text-sm text-slate-400">
          EduPath X is designed as a co‑pilot, not a judge. Once you run a
          simulation, you&apos;ll see a plain‑language explanation of why
          certain paths were suggested and what the system cannot see.
        </p>
      </div>
    );
  }

  const { summary, fairness_and_ethics, limitations } = data;

  return (
    <div className="glass-panel flex h-full flex-col gap-3 p-5 lg:p-6">
      <div className="panel-header">
        <div>
          <p className="panel-title">Ethical AI & Transparency</p>
          <h2 className="font-display text-xl text-slate-50">
            Why we suggested this
          </h2>
        </div>
      </div>

      <ExplainBlock explanation={summary} />
      <ExplainBlock explanation={fairness_and_ethics} />
      <ExplainBlock explanation={limitations} />
    </div>
  );
}

function ExplainBlock({ explanation }: { explanation: ExplanationBundle["summary"] }) {
  return (
    <div className="rounded-2xl border border-slate-800/80 bg-slate-950/70 p-3 text-xs">
      <h3 className="mb-1 text-[0.8rem] font-semibold text-slate-100">
        {explanation.title}
      </h3>
      <p className="text-[0.7rem] leading-snug text-slate-400">
        {explanation.details}
      </p>
      {Object.keys(explanation.factors).length > 0 && (
        <div className="mt-1 flex flex-wrap gap-1.5 text-[0.65rem] text-slate-300">
          {Object.entries(explanation.factors).map(([label, weight]) => (
            <span
              key={label}
              className="badge-pill border-slate-800/80 bg-slate-900/80"
            >
              {label} · {(weight * 100).toFixed(0)}%
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

