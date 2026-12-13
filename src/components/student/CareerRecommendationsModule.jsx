import React from 'react';
import { Compass, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import Badge from '../common/Badge';
import ProgressBar from '../common/ProgressBar';
import { CAREER_TRACKS } from '../../data/mockData';
import { rankCareerTracks } from '../../utils/studentAnalytics';

export default function CareerRecommendationsModule({
  currentUser,
  assessmentResult,
  onNavigateTab,
}) {
  const rankedCareers = rankCareerTracks(
    currentUser?.skills || [],
    CAREER_TRACKS,
    assessmentResult
  );

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Compass className="h-5 w-5 text-navy-900" />
              <h2 className="text-lg font-bold text-navy-900">Career Recommendations</h2>
            </div>
            <p className="mt-1 text-sm text-slate-500">
              Job roles ranked using rule-based matching against your recorded skill profile
              {assessmentResult
                ? ` and latest assessment (${assessmentResult.overallPct}%).`
                : '. Complete the Skill Assessment to refine your match accuracy.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('assessment')}
            className="rounded-lg border border-navy-200 px-3.5 py-2 text-xs font-semibold text-navy-900 hover:bg-navy-50"
          >
            {assessmentResult ? 'Update Assessment' : 'Take Skill Assessment'}
          </button>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {rankedCareers.map((item, idx) => (
            <div
              key={item.track.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-navy-300"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-navy-600">
                      #{idx + 1} Recommended Role
                    </span>
                    <h3 className="mt-0.5 text-lg font-bold text-navy-900">{item.track.title}</h3>
                    <p className="text-xs text-slate-500">{item.track.salaryRange}</p>
                  </div>
                  <Badge variant={item.readinessPercent >= 80 ? 'green' : 'navy'}>
                    {item.readinessPercent}% Ready
                  </Badge>
                </div>

                <div className="mt-3">
                  <ProgressBar value={item.readinessPercent} showPercent={false} />
                </div>

                <div className="mt-4 rounded-xl bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
                  <span className="font-bold text-navy-900">Why Recommended: </span>
                  {item.reason}
                </div>

                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Required Skills
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {item.items.map((req) => (
                      <Badge key={req.skill} variant={req.isMet ? 'green' : 'amber'}>
                        {req.isMet ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <AlertCircle className="h-3 w-3" />
                        )}
                        {req.skill} ({req.currentLevel}%/{req.targetLevel}%)
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => onNavigateTab('jobs')}
                  className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-800"
                >
                  Browse Matching Jobs
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateTab('gap-analysis')}
                  className="rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50"
                >
                  Inspect Gaps
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
