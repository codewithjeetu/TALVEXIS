import React, { useState } from 'react';
import { BarChart3, AlertCircle, CheckCircle2, BookOpen } from 'lucide-react';
import Badge from '../common/Badge';
import { CAREER_TRACKS } from '../../data/mockData';
import { evaluateCareerTrack } from '../../utils/studentAnalytics';

export default function SkillGapAnalysisModule({ currentUser, onNavigateTab }) {
  const [selectedCareerId, setSelectedCareerId] = useState(CAREER_TRACKS[0].id);
  const selectedTrack =
    CAREER_TRACKS.find((c) => c.id === selectedCareerId) || CAREER_TRACKS[0];

  const evaluation = evaluateCareerTrack(currentUser?.skills || [], selectedTrack);

  // SVG Donut Readiness Gauge
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (evaluation.readinessPercent / 100) * circumference;

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-navy-900" />
              <h2 className="text-lg font-bold text-navy-900">Skill Gap Analysis</h2>
            </div>
            <p className="mt-1 text-sm text-slate-500">
              Compare your current skill levels against industry benchmark requirements for a target
              career role.
            </p>
          </div>

          <div className="w-full sm:w-72">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Target Career Role
            </label>
            <select
              value={selectedCareerId}
              onChange={(e) => setSelectedCareerId(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-navy-900 focus:border-navy-700 focus:outline-none"
            >
              {CAREER_TRACKS.map((track) => (
                <option key={track.id} value={track.id}>
                  {track.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Readiness Gauge + Missing Skills Summary */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4 flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
            <div className="relative flex h-28 w-28 items-center justify-center">
              <svg className="h-28 w-28 -rotate-90" viewBox="0 0 104 104">
                <circle
                  cx="52"
                  cy="52"
                  r={radius}
                  stroke="#e2e8f0"
                  strokeWidth="10"
                  fill="none"
                />
                <circle
                  cx="52"
                  cy="52"
                  r={radius}
                  stroke="#0f2347"
                  strokeWidth="10"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
              <span className="absolute text-2xl font-extrabold text-navy-900">
                {evaluation.readinessPercent}%
              </span>
            </div>
            <h3 className="mt-3 text-base font-bold text-navy-900">{selectedTrack.title}</h3>
            <p className="mt-1 text-xs text-slate-500">{selectedTrack.summary}</p>
            <Badge variant="blue" className="mt-3">
              {evaluation.metSkills.length} of {evaluation.items.length} Benchmarks Met
            </Badge>
          </div>

          {/* Skill Readiness Bar Comparison Chart */}
          <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-navy-900">
                Skill Readiness Comparison Chart
              </h3>
              <div className="flex items-center gap-4 text-[11px] font-medium text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-navy-900" />
                  Your Level
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-slate-300" />
                  Target Benchmark
                </span>
              </div>
            </div>

            <div className="mt-4 space-y-4">
              {evaluation.items.map((item) => (
                <div key={item.skill} className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-800">{item.skill}</span>
                      {item.isMet ? (
                        <Badge variant="green">
                          <CheckCircle2 className="h-3 w-3" />
                          Met
                        </Badge>
                      ) : item.isMissing ? (
                        <Badge variant="red">Missing</Badge>
                      ) : (
                        <Badge variant="amber">Gap: -{item.gap}%</Badge>
                      )}
                    </div>
                    <span className="font-semibold text-navy-900">
                      {item.currentLevel}% / {item.targetLevel}%
                    </span>
                  </div>

                  {/* Dual Layer Bar Chart */}
                  <div className="relative h-3.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="absolute inset-y-0 left-0 rounded-full bg-slate-300/70"
                      style={{ width: `${item.targetLevel}%` }}
                      title={`Target: ${item.targetLevel}%`}
                    />
                    <div
                      className={`relative h-full rounded-full transition-all duration-500 ${
                        item.isMet ? 'bg-emerald-600' : 'bg-navy-900'
                      }`}
                      style={{ width: `${item.currentLevel}%` }}
                      title={`Your score: ${item.currentLevel}%`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Missing Skills & Recommended Learning Topics */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-5">
            <div className="flex items-center gap-2 text-amber-800">
              <AlertCircle className="h-4 w-4" />
              <h3 className="text-sm font-bold">Missing or Below-Target Skills</h3>
            </div>
            {evaluation.missingOrWeak.length > 0 ? (
              <ul className="mt-3 space-y-2.5 text-xs">
                {evaluation.missingOrWeak.map((gap) => (
                  <li
                    key={gap.skill}
                    className="flex items-center justify-between rounded-lg border border-amber-200/70 bg-white px-3.5 py-2.5"
                  >
                    <span className="font-semibold text-navy-900">{gap.skill}</span>
                    <span className="text-amber-700 font-semibold">
                      {gap.isMissing
                        ? `Missing (Need ${gap.targetLevel}%)`
                        : `${gap.currentLevel}% → Target ${gap.targetLevel}%`}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-xs font-medium text-emerald-700">
                Great work! You meet all required skill benchmarks for {selectedTrack.title}.
              </p>
            )}
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-navy-900">
                <BookOpen className="h-4 w-4" />
                <h3 className="text-sm font-bold">Recommended Learning Topics</h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab('learning')}
                className="text-xs font-semibold text-navy-700 hover:underline"
              >
                All Courses →
              </button>
            </div>
            {evaluation.recommendedCourses.length > 0 ? (
              <ul className="mt-3 space-y-2.5 text-xs">
                {evaluation.recommendedCourses.map((course) => (
                  <li
                    key={course.id}
                    className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5"
                  >
                    <p className="font-semibold text-navy-900">{course.title}</p>
                    <p className="mt-0.5 text-slate-500">
                      Builds: {course.targetSkills.join(', ')} • {course.duration}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-xs text-slate-600">
                Explore advanced courses in the Learning Recommendations tab to keep sharpening your
                skills.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
