import type { RecommendationBundle } from "../api/types";

interface RecommendationPanelProps {
  data: RecommendationBundle | null;
}

export function RecommendationPanel({ data }: RecommendationPanelProps) {
  if (!data) {
    return (
      <div className="glass-panel h-full p-5 lg:p-6">
        <div className="panel-header">
          <div>
            <p className="panel-title">AI Recommendation Engine</p>
            <h2 className="font-display text-xl text-slate-50">
              Targeted next steps
            </h2>
          </div>
        </div>
        <p className="mt-3 text-sm text-slate-400">
          After running a simulation, you&apos;ll get concrete suggestions for
          skills, courses, certifications, and experiences that move you closer
          to your ideal path.
        </p>
      </div>
    );
  }

  return (
    <div className="glass-panel flex h-full flex-col p-5 lg:p-6">
      <div className="panel-header">
        <div>
          <p className="panel-title">AI Recommendation Engine</p>
          <h2 className="font-display text-xl text-slate-50">
            Curated roadmap for you
          </h2>
        </div>
      </div>
      <div className="mt-2 grid flex-1 grid-cols-2 gap-3 text-xs">
        <RecColumn title="Skills" items={data.skills} />
        <RecColumn title="Courses" items={data.courses} />
        <RecColumn title="Certifications" items={data.certifications} />
        <RecColumn title="Experiences" items={data.experiences} />
      </div>
    </div>
  );
}

function RecColumn({
  title,
  items,
}: {
  title: string;
  items: RecommendationBundle["skills"];
}) {
  return (
    <div className="rounded-2xl border border-slate-800/80 bg-slate-950/70 p-3">
      <h3 className="mb-2 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-slate-400">
        {title}
      </h3>
      <div className="flex flex-col gap-1.5">
        {items.map((item) => (
          <div key={item.id} className="rounded-xl bg-slate-900/80 p-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[0.75rem] text-slate-100">
                {item.label}
              </span>
              <span className="text-[0.6rem] text-cyan-300">
                Priority · {item.priority}
              </span>
            </div>
            <p className="mt-1 text-[0.65rem] leading-snug text-slate-400">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

