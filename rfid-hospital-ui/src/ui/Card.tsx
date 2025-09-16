import { ReactNode } from "react";

export default function Card({
  title,
  children,
  right,
}: {
  title?: string;
  right?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl2 shadow-soft p-4 transition-colors duration-300">
      {(title || right) && (
        <div className="flex items-center justify-between mb-3">
          <div className="font-medium text-slate-900 dark:text-slate-100">
            {title}
          </div>
          {right}
        </div>
      )}
      <div className="text-slate-700 dark:text-slate-200">{children}</div>
    </div>
  );
}
