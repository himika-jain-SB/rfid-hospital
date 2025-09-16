export default function Stat({ label, value, sub }: { label: string; value: number; sub: string }) {
  return (
    <div className="p-4 rounded-xl2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-soft">
      <div className="text-sm text-slate-500 dark:text-slate-400">{label}</div>
      <div className="text-2xl font-semibold text-slate-900 dark:text-white">{value}</div>
      <div className="text-xs text-slate-400 dark:text-slate-500">{sub}</div>
    </div>
  );
}
