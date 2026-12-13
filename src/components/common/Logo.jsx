import React from 'react';

/**
 * TALVEXIS abstract connected-network logo representing
 * Education, Talent, Technology, and Industry.
 */
export function TalvexisMark({ className = 'h-9 w-9', light = false }) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        width="44"
        height="44"
        rx="11"
        fill={light ? '#102547' : '#0A1931'}
        stroke={light ? '#1de4cb' : '#183666'}
        strokeWidth="1.5"
      />
      {/* Connected network links */}
      <path
        d="M12 29L20.5 15L32 13.5M12 29L25.5 31L32 13.5M20.5 15L25.5 31"
        stroke="#00c9b4"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* 4 Ecosystem Nodes: Education, Talent, Technology, Industry */}
      <circle cx="12" cy="29" r="3.2" fill="#FFFFFF" stroke="#00c9b4" strokeWidth="1.6" />
      <circle cx="20.5" cy="15" r="3.2" fill="#00c9b4" stroke="#FFFFFF" strokeWidth="1.5" />
      <circle cx="32" cy="13.5" r="3.6" fill="#FFFFFF" stroke="#00c9b4" strokeWidth="1.8" />
      <circle cx="25.5" cy="31" r="2.8" fill="#00c9b4" stroke="#FFFFFF" strokeWidth="1.4" />
    </svg>
  );
}

export default function Logo({ light = false, showTagline = false }) {
  return (
    <div className="flex items-center gap-2.5">
      <TalvexisMark className="h-9 w-9 shrink-0 shadow-sm" light={light} />
      <div className="flex flex-col leading-none">
        <span
          className={`text-lg font-extrabold tracking-tight ${
            light ? 'text-white' : 'text-navy-900'
          }`}
        >
          TALVEX<span className={light ? 'text-teal-400' : 'text-teal-600'}>IS</span>
        </span>
        <span
          className={`mt-0.5 text-[10px] font-semibold tracking-wider uppercase ${
            light ? 'text-teal-300/90' : 'text-slate-500'
          }`}
        >
          {showTagline ? 'Turning Potential into Opportunity' : 'Academia • Industry'}
        </span>
      </div>
    </div>
  );
}
