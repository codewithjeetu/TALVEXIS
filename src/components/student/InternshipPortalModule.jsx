import React, { useMemo, useState } from 'react';
import { Briefcase, Search, MapPin, Clock, CheckCircle2, GraduationCap } from 'lucide-react';
import Badge from '../common/Badge';
import { computeSkillMatchPercent } from '../../utils/studentAnalytics';

export default function InternshipPortalModule({
  currentUser,
  opportunities,
  myApplications,
  onApplyClick,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [modeFilter, setModeFilter] = useState('All');
  const [skillFilter, setSkillFilter] = useState('All');

  const internships = useMemo(
    () => opportunities.filter((o) => o.status === 'approved' && o.type === 'internship'),
    [opportunities]
  );

  const allSkills = useMemo(() => {
    const set = new Set();
    internships.forEach((opp) => opp.requiredSkills.forEach((sk) => set.add(sk)));
    return ['All', ...Array.from(set)];
  }, [internships]);

  const filteredInternships = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return internships.filter((opp) => {
      const matchesQuery =
        !q ||
        opp.title.toLowerCase().includes(q) ||
        opp.company.toLowerCase().includes(q) ||
        opp.requiredSkills.some((sk) => sk.toLowerCase().includes(q));

      const mode = opp.workMode || (opp.location.toLowerCase().includes('remote') ? 'Remote' : 'Hybrid');
      const matchesMode = modeFilter === 'All' || mode === modeFilter;

      const matchesSkill =
        skillFilter === 'All' || opp.requiredSkills.includes(skillFilter);

      return matchesQuery && matchesMode && matchesSkill;
    });
  }, [internships, searchQuery, modeFilter, skillFilter]);

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-navy-900" />
              <h2 className="text-lg font-bold text-navy-900">Internship Portal</h2>
            </div>
            <p className="mt-1 text-sm text-slate-500">
              Search and filter verified industry internships. Duplicate applications are
              automatically prevented.
            </p>
          </div>
          <Badge variant="blue">{filteredInternships.length} Available Internships</Badge>
        </div>

        {/* Search & Filters */}
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search role, company, or skill..."
              className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-xs focus:border-navy-700 focus:outline-none"
            />
          </div>

          <select
            value={modeFilter}
            onChange={(e) => setModeFilter(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-navy-900 focus:border-navy-700 focus:outline-none"
          >
            <option value="All">All Work Modes</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
          </select>

          <select
            value={skillFilter}
            onChange={(e) => setSkillFilter(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-navy-900 focus:border-navy-700 focus:outline-none"
          >
            {allSkills.map((sk) => (
              <option key={sk} value={sk}>
                {sk === 'All' ? 'Filter by Required Skill (All)' : sk}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Internship Cards */}
      <div className="grid gap-5 md:grid-cols-2">
        {filteredInternships.map((opp) => {
          const alreadyApplied = myApplications.some((a) => a.opportunityId === opp.id);
          const matchPct = computeSkillMatchPercent(currentUser?.skills || [], opp.requiredSkills);
          return (
            <div
              key={opp.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-navy-300"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Badge variant="blue">INTERNSHIP</Badge>
                    <h3 className="mt-2 text-base font-bold text-navy-900">{opp.title}</h3>
                    <p className="text-xs font-semibold text-slate-600">{opp.company}</p>
                  </div>
                  <Badge variant="green">{matchPct}% Skill Match</Badge>
                </div>

                <p className="mt-3 text-sm text-slate-600">{opp.description}</p>

                <div className="mt-4 space-y-1.5 rounded-xl bg-slate-50 p-3.5 text-xs text-slate-600">
                  <p className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-navy-700 shrink-0" />
                    <span>
                      <strong className="text-navy-900">Location:</strong> {opp.location}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-navy-700 shrink-0" />
                    <span>
                      <strong className="text-navy-900">Duration:</strong> {opp.duration} •{' '}
                      {opp.stipendOrSalary}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <GraduationCap className="h-3.5 w-3.5 text-navy-700 shrink-0" />
                    <span>
                      <strong className="text-navy-900">Eligibility:</strong>{' '}
                      {opp.eligibility || 'Open to enrolled Engineering / CS students'}
                    </span>
                  </p>
                </div>

                <div className="mt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Required Skills
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {opp.requiredSkills.map((sk) => (
                      <span
                        key={sk}
                        className="rounded-md bg-navy-50 px-2.5 py-1 text-[11px] font-semibold text-navy-900"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                {alreadyApplied ? (
                  <button
                    type="button"
                    disabled
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700 cursor-not-allowed"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Already Applied (Duplicate Prevented)
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onApplyClick(opp)}
                    className="w-full rounded-lg bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-navy-800"
                  >
                    Apply for Internship
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {filteredInternships.length === 0 && (
          <div className="md:col-span-2 rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            No internships match your selected search or filters. Try clearing one of the filters.
          </div>
        )}
      </div>
    </div>
  );
}
