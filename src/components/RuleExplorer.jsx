import { RULES } from "../constants.js";
const RuleExplorer = ({ activeRule, setActiveRule }) => {
  console.log(activeRule);
  return (
    <div className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-lg backdrop-blur">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Rule Explorer</h2>
        <span className="text-xs font-medium uppercase tracking-widest text-slate-500">
          Tap to expand
        </span>
      </div>
      <div className="mt-6 grid gap-4">
        {RULES.map((rule) => (
          <button
            key={rule.id}
            type="button"
            onClick={() => setActiveRule(rule.id)}
            className={`rounded-2xl border px-4 py-4 text-left transition ${
              activeRule === rule.id
                ? "border-emerald-400 bg-emerald-50"
                : "border-slate-200 bg-white hover:border-slate-300"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-base font-semibold text-slate-900">
                {rule.title}
              </h3>
              <span
                className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
                  activeRule === rule.id
                    ? "bg-emerald-500 text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {RULES.findIndex((item) => item.id === rule.id) + 1}
              </span>
            </div>
            {activeRule === rule.id && (
              <div className="mt-3 space-y-3 text-sm text-slate-700">
                <p>{rule.body}</p>
                <div className="rounded-xl border border-dashed border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs font-medium text-emerald-900">
                  Example: {rule.example}
                </div>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default RuleExplorer;
