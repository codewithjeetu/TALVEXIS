import React, { useState } from 'react';
import { ListChecks, Calendar, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import Badge from '../common/Badge';

export default function ApplicationTrackingModule({
  myApplications,
  opportunities,
  onNavigateTab,
}) {
  const [expandedId, setExpandedId] = useState(myApplications[0]?.id || null);

  const getBadgeVariant = (status) => {
    if (status === 'Accepted' || status === 'Shortlisted') return 'green';
    if (status === 'Rejected') return 'red';
    return 'blue';
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <ListChecks className="h-5 w-5 text-navy-900" />
              <h2 className="text-lg font-bold text-navy-900">Application Tracking</h2>
            </div>
            <p className="mt-1 text-sm text-slate-500">
              View every internship, job, and project you applied to along with submission dates and
              status updates.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onNavigateTab('internships')}
              className="rounded-lg border border-navy-200 px-3.5 py-2 text-xs font-semibold text-navy-900 hover:bg-navy-50"
            >
              Browse Internships
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('jobs')}
              className="rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-800"
            >
              Browse Jobs
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {myApplications.map((app) => {
            const opp = opportunities.find((o) => o.id === app.opportunityId);
            const isExpanded = expandedId === app.id;
            const updates = app.statusUpdates || [
              {
                status: app.status,
                date: app.appliedAt,
                note: 'Application recorded on TALVEXIS.',
              },
            ];

            return (
              <div
                key={app.id}
                className="rounded-xl border border-slate-200 bg-white transition hover:border-navy-200"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 p-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="navy">{(opp?.type || 'role').toUpperCase()}</Badge>
                      <h3 className="text-base font-bold text-navy-900">
                        {opp?.title || 'Opportunity'}
                      </h3>
                    </div>
                    <p className="mt-1 text-xs font-medium text-slate-600">
                      {opp?.company || 'Partner Organization'} • {opp?.location || 'Remote'}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-500">
                      <Calendar className="h-3.5 w-3.5" />
                      Applied on {app.appliedAt}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <Badge variant={getBadgeVariant(app.status)}>{app.status}</Badge>
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : app.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50"
                    >
                      Status Updates
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-4 space-y-3">
                    <div className="text-xs text-slate-600">
                      <span className="font-semibold text-navy-900">Submitted Cover Note: </span>
                      {app.coverNote}
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Status History
                      </p>
                      <div className="mt-2 space-y-2">
                        {updates.map((u, idx) => (
                          <div
                            key={`${app.id}-upd-${idx}`}
                            className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs"
                          >
                            <Clock className="mt-0.5 h-3.5 w-3.5 text-navy-700 shrink-0" />
                            <div className="flex-1">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-bold text-navy-900">{u.status}</span>
                                <span className="text-slate-400">{u.date}</span>
                              </div>
                              <p className="mt-0.5 text-slate-600">{u.note}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {myApplications.length === 0 && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-500">
              You have not submitted any applications yet. Visit the Internship Portal or Job Portal
              to apply.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
