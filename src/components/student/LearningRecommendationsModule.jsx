import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Clock, Award } from 'lucide-react';
import Badge from '../common/Badge';
import { LEARNING_RECOMMENDATIONS } from '../../data/mockData';

export default function LearningRecommendationsModule({
  currentUser,
  updateCurrentUserProfile,
  onNavigateTab,
}) {
  const [filterMode, setFilterMode] = useState('all'); // all | gaps
  const [enrolledIds, setEnrolledIds] = useState([]);
  const [completedIds, setCompletedIds] = useState([]);

  const studentSkills = currentUser?.skills || [];
  const lowSkills = new Set(
    studentSkills.filter((s) => s.level < 75).map((s) => s.name.toLowerCase())
  );

  const enrichedCourses = LEARNING_RECOMMENDATIONS.map((course) => {
    const closesGap = course.targetSkills.some((sk) => lowSkills.has(sk.toLowerCase()));
    return { ...course, closesGap };
  });

  const visibleCourses =
    filterMode === 'gaps'
      ? enrichedCourses.filter((c) => c.closesGap)
      : enrichedCourses;

  const toggleEnroll = (id) => {
    setEnrolledIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleMarkCompleted = (course) => {
    if (!completedIds.includes(course.id)) {
      setCompletedIds((prev) => [...prev, course.id]);
    }
    if (course.type === 'Certification') {
      const certs = currentUser?.certifications || [];
      const exists = certs.some((c) => c.title === course.title);
      if (!exists) {
        updateCurrentUserProfile({
          certifications: [
            {
              id: `cert-${Date.now()}`,
              title: course.title,
              issuer: course.provider,
              issuedDate: new Date().toISOString().slice(0, 7),
              credentialId: `SB-${course.id.toUpperCase()}`,
            },
            ...certs,
          ],
        });
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-navy-900" />
              <h2 className="text-lg font-bold text-navy-900">
                Learning Recommendations (Courses & Certifications)
              </h2>
            </div>
            <p className="mt-1 text-sm text-slate-500">
              Sample curated courses and certifications mapped to the technical and soft skills on
              your profile.
            </p>
          </div>

          <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`rounded-md px-3 py-1.5 transition ${
                filterMode === 'all' ? 'bg-navy-900 text-white' : 'text-slate-600'
              }`}
            >
              All Courses
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('gaps')}
              className={`rounded-md px-3 py-1.5 transition ${
                filterMode === 'gaps' ? 'bg-navy-900 text-white' : 'text-slate-600'
              }`}
            >
              Closes Skill Gaps
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleCourses.map((course) => {
          const isEnrolled = enrolledIds.includes(course.id);
          const isCompleted = completedIds.includes(course.id);
          return (
            <div
              key={course.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant={course.type === 'Certification' ? 'navy' : 'blue'}>
                    {course.type}
                  </Badge>
                  {course.closesGap && <Badge variant="amber">Recommended for Skill Gap</Badge>}
                </div>

                <h3 className="mt-3 text-base font-bold text-navy-900">{course.title}</h3>
                <p className="mt-1 text-xs font-medium text-slate-500">{course.provider}</p>

                <div className="mt-2 flex items-center gap-3 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {course.duration}
                  </span>
                  <span>• {course.level}</span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-600">{course.reason}</p>

                <div className="mt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Skills Developed
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {course.targetSkills.map((sk) => (
                      <span
                        key={sk}
                        className="rounded-md bg-navy-50 px-2 py-0.5 text-[11px] font-semibold text-navy-900"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                {isCompleted ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" />
                    Completed{course.type === 'Certification' ? ' & Added to Portfolio' : ''}
                  </span>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => toggleEnroll(course.id)}
                      className={`flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                        isEnrolled
                          ? 'border border-navy-200 bg-navy-50 text-navy-900'
                          : 'bg-navy-900 text-white hover:bg-navy-800'
                      }`}
                    >
                      {isEnrolled ? 'In Progress' : 'Start Learning'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMarkCompleted(course)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      title="Mark completed"
                    >
                      <Award className="h-3.5 w-3.5" />
                      Complete
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}

        {visibleCourses.length === 0 && (
          <div className="md:col-span-3 rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            All recorded skills are already at 75% or above! Switch to “All Courses” to explore
            more learning paths, or{' '}
            <button
              type="button"
              onClick={() => onNavigateTab('assessment')}
              className="font-semibold text-navy-900 underline"
            >
              retake your assessment
            </button>
            .
          </div>
        )}
      </div>
    </div>
  );
}
