const Toggle = ({ label, value, onChange }) => {
  return (
    <button
      type="button"
      onClick={() => onChange(!value)}
      className={`flex items-center justify-between gap-4 rounded-full border px-4 py-2 text-left text-sm font-medium transition ${
        value
          ? "border-emerald-400 bg-emerald-50 text-emerald-900"
          : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
      }`}
    >
      <span>{label}</span>
      <span
        className={`inline-flex h-6 w-11 items-center rounded-full border px-1 transition ${
          value
            ? "border-emerald-400 bg-emerald-500"
            : "border-slate-300 bg-slate-100"
        }`}
      >
        <span
          className={`h-4 w-4 rounded-full bg-white transition ${
            value ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </span>
    </button>
  );
};
export default Toggle;
