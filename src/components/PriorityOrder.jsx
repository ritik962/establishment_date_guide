const PriorityOrder = () => {
  return (
    <div className="mx-auto grid max-w-6xl gap-6 rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-lg backdrop-blur md:grid-cols-3">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Priority Order
        </p>
        <p className="text-sm text-slate-700">
          Resolve mergers and establishment-vs-opening first, then apply the
          school-specific high school rule.
        </p>
      </div>
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Consistency Check
        </p>
        <p className="text-sm text-slate-700">
          Location or status changes never reset the establishment year.
        </p>
      </div>
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Missing Data
        </p>
        <p className="text-sm text-slate-700">
          If high school dates are missing, fall back to the overall school
          establishment date.
        </p>
      </div>
    </div>
  );
};

export default PriorityOrder;
