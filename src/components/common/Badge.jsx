import React from 'react';

const VARIANT_CLASSES = {
  navy: 'bg-navy-100 text-navy-900 border-navy-200',
  teal: 'bg-teal-50 text-teal-800 border-teal-200',
  green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  amber: 'bg-amber-50 text-amber-700 border-amber-200',
  red: 'bg-rose-50 text-rose-700 border-rose-200',
  slate: 'bg-slate-100 text-slate-700 border-slate-200',
  blue: 'bg-teal-50 text-navy-900 border-teal-200',
};

export default function Badge({ children, variant = 'navy', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.navy
      } ${className}`}
    >
      {children}
    </span>
  );
}
