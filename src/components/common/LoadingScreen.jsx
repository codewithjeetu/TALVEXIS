import React from 'react';
import { TalvexisMark } from './Logo';

export default function LoadingScreen({ message = 'Loading TALVEXIS workspace...' }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center">
      <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white px-8 py-7 shadow-sm">
        <div className="relative flex items-center justify-center">
          <span className="absolute h-14 w-14 animate-ping rounded-2xl bg-teal-400/20" />
          <TalvexisMark className="relative h-12 w-12" />
        </div>
        <p className="mt-4 text-base font-extrabold tracking-tight text-navy-900">
          TALVEX<span className="text-teal-600">IS</span>
        </p>
        <p className="mt-1 text-xs font-medium text-teal-700">
          Turning Potential into Opportunity.
        </p>
        <p className="mt-3 text-xs text-slate-500">{message}</p>
      </div>
    </div>
  );
}
