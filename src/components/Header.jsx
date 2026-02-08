const Header = () => {
  return (
    <div className="space-y-6">
      <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
        Establishment Date Guide
      </div>
      <h1 className="text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
        Date of Establishment Rules,
        <span className="block text-emerald-700">
          made simple and scannable.
        </span>
      </h1>
      <p className="max-w-2xl text-base text-slate-700 sm:text-lg">
        Use this interactive page to resolve establishment dates quickly. Tap a
        rule for details or walk through the decision helper to see which rule
        applies first.
      </p>
    </div>
  );
};

export default Header;
