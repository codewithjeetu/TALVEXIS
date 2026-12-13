import React, { useState } from 'react';
import { CheckCircle2, AlertTriangle, ClipboardCheck, RotateCcw, ArrowRight } from 'lucide-react';
import Badge from '../common/Badge';
import ProgressBar from '../common/ProgressBar';
import { ASSESSMENT_QUESTIONS } from '../../data/mockData';

export default function SkillAssessmentModule({
  currentUser,
  updateCurrentUserProfile,
  assessmentResult,
  setAssessmentResult,
  onNavigateTab,
}) {
  const [answers, setAnswers] = useState({});
  const [error, setError] = useState('');

  const technicalQuestions = ASSESSMENT_QUESTIONS.filter((q) => q.category === 'technical');
  const softQuestions = ASSESSMENT_QUESTIONS.filter((q) => q.category === 'soft');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (Object.keys(answers).length < ASSESSMENT_QUESTIONS.length) {
      setError(
        `Please answer all ${ASSESSMENT_QUESTIONS.length} questions (${Object.keys(answers).length}/${ASSESSMENT_QUESTIONS.length} completed).`
      );
      return;
    }

    let techCorrect = 0;
    let softCorrect = 0;
    const perSkill = {};

    ASSESSMENT_QUESTIONS.forEach((q) => {
      const isCorrect = answers[q.id] === q.correctIndex;
      if (isCorrect) {
        if (q.category === 'technical') techCorrect += 1;
        else softCorrect += 1;
      }
      if (!perSkill[q.skill]) {
        perSkill[q.skill] = { skill: q.skill, category: q.category, correct: 0, total: 0 };
      }
      perSkill[q.skill].total += 1;
      if (isCorrect) perSkill[q.skill].correct += 1;
    });

    const totalCorrect = techCorrect + softCorrect;
    const overallPct = Math.round((totalCorrect / ASSESSMENT_QUESTIONS.length) * 100);
    const technicalPct = Math.round((techCorrect / technicalQuestions.length) * 100);
    const softPct = Math.round((softCorrect / softQuestions.length) * 100);

    const skillBreakdown = Object.values(perSkill).map((item) => ({
      ...item,
      score: Math.round((item.correct / item.total) * 100),
    }));

    const strengths = skillBreakdown.filter((s) => s.score >= 75);
    const gaps = skillBreakdown.filter((s) => s.score < 75);

    const resultPayload = {
      overallPct,
      technicalPct,
      softPct,
      totalCorrect,
      totalQuestions: ASSESSMENT_QUESTIONS.length,
      skillBreakdown,
      strengths,
      gaps,
      completedAt: new Date().toLocaleDateString(),
    };

    setAssessmentResult(resultPayload);

    // Sync assessment findings into the student's skill profile
    const existingSkills = [...(currentUser?.skills || [])];
    skillBreakdown.forEach((item) => {
      const idx = existingSkills.findIndex(
        (s) => s.name.toLowerCase() === item.skill.toLowerCase()
      );
      if (idx >= 0) {
        const currentLevel = existingSkills[idx].level || 60;
        existingSkills[idx] = {
          ...existingSkills[idx],
          verified: item.score >= 75,
          level: item.score >= 75 ? Math.max(currentLevel, 82) : Math.min(currentLevel, 55),
        };
      } else {
        existingSkills.push({
          name: item.skill,
          category: item.category,
          level: item.score >= 75 ? 80 : 45,
          verified: item.score >= 75,
        });
      }
    });

    updateCurrentUserProfile({ skills: existingSkills });
  };

  const handleReset = () => {
    setAnswers({});
    setError('');
    setAssessmentResult(null);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <ClipboardCheck className="h-5 w-5 text-navy-900" />
              <h2 className="text-lg font-bold text-navy-900">
                Technical & Soft Skill Assessment
              </h2>
            </div>
            <p className="mt-1 text-sm text-slate-500">
              Complete the {ASSESSMENT_QUESTIONS.length}-question evaluation to calculate your skill
              profile, identify strengths and skill gaps, and update your career recommendations.
            </p>
          </div>
          {assessmentResult && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Retake Assessment
            </button>
          )}
        </div>

        {/* Assessment Results Summary */}
        {assessmentResult && (
          <div className="mt-6 space-y-5 rounded-2xl border border-navy-200 bg-navy-50/50 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-navy-600">
                  Generated Skill Profile
                </p>
                <h3 className="text-xl font-extrabold text-navy-900">
                  Overall Score: {assessmentResult.overallPct}% ({assessmentResult.totalCorrect}/
                  {assessmentResult.totalQuestions} Correct)
                </h3>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => onNavigateTab('gap-analysis')}
                  className="inline-flex items-center gap-1 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-800"
                >
                  View Skill Gap Analysis
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateTab('careers')}
                  className="rounded-lg border border-navy-200 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 hover:bg-navy-50"
                >
                  Career Matches
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <ProgressBar value={assessmentResult.technicalPct} label="Technical Skills Score" />
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <ProgressBar
                  value={assessmentResult.softPct}
                  label="Soft Skills Score"
                  color="bg-navy-600"
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-emerald-200 bg-white p-4">
                <div className="flex items-center gap-2 text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" />
                  <h4 className="text-sm font-bold">Identified Strengths</h4>
                </div>
                {assessmentResult.strengths.length > 0 ? (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {assessmentResult.strengths.map((s) => (
                      <Badge key={s.skill} variant="green">
                        {s.skill} ({s.score}%)
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 text-xs text-slate-500">
                    No skills scored 75%+ on this attempt. Review the learning recommendations.
                  </p>
                )}
              </div>

              <div className="rounded-xl border border-amber-200 bg-white p-4">
                <div className="flex items-center gap-2 text-amber-700">
                  <AlertTriangle className="h-4 w-4" />
                  <h4 className="text-sm font-bold">Identified Skill Gaps</h4>
                </div>
                {assessmentResult.gaps.length > 0 ? (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {assessmentResult.gaps.map((g) => (
                      <Badge key={g.skill} variant="amber">
                        {g.skill} ({g.score}%)
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 text-xs text-emerald-700 font-medium">
                    No immediate gaps detected across the assessed areas!
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700">
            {error}
          </div>
        )}

        {/* Questionnaire Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-navy-900">
              Part A: Technical Skills ({technicalQuestions.length} Questions)
            </h3>
            {technicalQuestions.map((q, idx) => (
              <div key={q.id} className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-500">
                    Technical Q{idx + 1}
                  </span>
                  <Badge variant="navy">{q.skill}</Badge>
                </div>
                <p className="mt-2 text-sm font-semibold text-navy-900">{q.question}</p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt, optIdx) => (
                    <label
                      key={opt}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-xs sm:text-sm transition ${
                        answers[q.id] === optIdx
                          ? 'border-navy-900 bg-navy-50 text-navy-900 font-medium'
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <input
                        type="radio"
                        name={q.id}
                        checked={answers[q.id] === optIdx}
                        onChange={() => setAnswers({ ...answers, [q.id]: optIdx })}
                        className="accent-navy-900"
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-navy-900">
              Part B: Soft Skills & Engineering Collaboration ({softQuestions.length} Questions)
            </h3>
            {softQuestions.map((q, idx) => (
              <div key={q.id} className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-500">Soft Skill Q{idx + 1}</span>
                  <Badge variant="blue">{q.skill}</Badge>
                </div>
                <p className="mt-2 text-sm font-semibold text-navy-900">{q.question}</p>
                <div className="mt-3 space-y-2">
                  {q.options.map((opt, optIdx) => (
                    <label
                      key={opt}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-xs sm:text-sm transition ${
                        answers[q.id] === optIdx
                          ? 'border-navy-900 bg-navy-50 text-navy-900 font-medium'
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <input
                        type="radio"
                        name={q.id}
                        checked={answers[q.id] === optIdx}
                        onChange={() => setAnswers({ ...answers, [q.id]: optIdx })}
                        className="accent-navy-900"
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-4">
            <p className="text-xs text-slate-500">
              Answered: {Object.keys(answers).length} / {ASSESSMENT_QUESTIONS.length}
            </p>
            <button
              type="submit"
              className="rounded-lg bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
            >
              Calculate Skill Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
