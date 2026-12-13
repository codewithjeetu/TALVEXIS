import React from 'react';

export default function ProgressBar({ value = 0, label, showPercent = true, color = 'bg-navy-900' }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className="w-full">
      {(label || showPercent) && (
        <div className="mb-1.5 flex items-center justify-between text-xs font-medium">
          <span className="text-slate-700">{label}</span>
          {showPercent && <span className="font-semibold text-navy-900">{clamped}%</span>}
        </div>
      )}
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full transition-all duration-500 ${color}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
