import React, { useState } from 'react';
import {
  Award,
  Briefcase,
  ClipboardCheck,
  FolderGit2,
  ListChecks,
  Plus,
  Sparkles,
  ArrowRight,
  UserCheck,
} from 'lucide-react';
import StatCard from '../common/StatCard';
import ProgressBar from '../common/ProgressBar';
import Badge from '../common/Badge';
import { computeProfileCompletion, computeSkillMatchPercent } from '../../utils/studentAnalytics';

export default function StudentOverview({
  currentUser,
  updateCurrentUserProfile,
  opportunities,
  myApplications,
  onNavigateTab,
  onApplyClick,
}) {
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState(70);
  const [newSkillCategory, setNewSkillCategory] = useState('technical');
  const [skillError, setSkillError] = useState('');

  const [profileSaved, setProfileSaved] = useState(false);

  const skills = currentUser?.skills || [];
  const portfolio = currentUser?.portfolio || [];
  const certifications = currentUser?.certifications || [];
  const achievements = currentUser?.achievements || [];

  const profileCompletion = computeProfileCompletion(currentUser);

  const activeInternshipApps = myApplications.filter((app) => {
    const opp = opportunities.find((o) => o.id === app.opportunityId);
    return (
      opp?.type === 'internship' &&
      (app.status === 'Applied' || app.status === 'Shortlisted' || app.status === 'Accepted')
    );
  });

  const recommendedOpportunities = opportunities
    .filter((o) => o.status === 'approved')
    .map((o) => ({
      ...o,
      computedMatch: computeSkillMatchPercent(skills, o.requiredSkills),
    }))
    .sort((a, b) => b.computedMatch - a.computedMatch)
    .slice(0, 3);

  const handleAddSkill = (e) => {
    e.preventDefault();
    setSkillError('');
    const trimmed = newSkillName.trim();
    if (!trimmed) {
      setSkillError('Please enter a skill name.');
      return;
    }
    if (skills.some((s) => s.name.toLowerCase() === trimmed.toLowerCase())) {
      setSkillError('This skill is already in your profile.');
      return;
    }
    const levelNum = Number(newSkillLevel);
    if (Number.isNaN(levelNum) || levelNum < 10 || levelNum > 100) {
      setSkillError('Proficiency level must be between 10 and 100.');
      return;
    }

    updateCurrentUserProfile({
      skills: [
        ...skills,
        {
          name: trimmed,
          level: levelNum,
          category: newSkillCategory,
          verified: false,
        },
      ],
    });
    setNewSkillName('');
    setNewSkillLevel(70);
  };

  const handleSaveProfileDetails = (e) => {
    e.preventDefault();
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-2xl bg-navy-900 p-6 text-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
              TALVEXIS Student Workspace • Turning Potential into Opportunity
            </p>
            <h2 className="mt-1 text-2xl font-bold">Welcome back, {currentUser?.name}</h2>
            <p className="mt-1 text-sm text-blue-100">
              {currentUser?.organization} • {currentUser?.department || 'Engineering'} •{' '}
              {currentUser?.semester || 'Active Cohort'}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigateTab('assessment')}
              className="rounded-lg bg-white px-4 py-2 text-xs font-semibold text-navy-900 hover:bg-blue-50"
            >
              Take Skill Assessment
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('internships')}
              className="rounded-lg border border-teal-400/40 px-4 py-2 text-xs font-semibold text-teal-200 hover:bg-navy-800"
            >
              Explore Internships
            </button>
          </div>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Profile Completion"
          value={`${profileCompletion}%`}
          subtitle="Includes skills, portfolio & certs"
          icon={Award}
        />
        <StatCard
          title="Total Applications"
          value={myApplications.length}
          subtitle="Internships, jobs & projects"
          icon={ListChecks}
        />
        <StatCard
          title="Active Internships"
          value={activeInternshipApps.length}
          subtitle="Applied, shortlisted or accepted"
          icon={Briefcase}
        />
        <StatCard
          title="Recommended Matches"
          value={recommendedOpportunities.length}
          subtitle="Top role fits from your skills"
          icon={Sparkles}
        />
      </div>

      {/* Student Profile + Profile Completion & Skills Overview */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Student Profile Information & Completion */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <UserCheck className="h-5 w-5 text-navy-900" />
              <h3 className="text-base font-bold text-navy-900">Student Profile & Completion</h3>
            </div>
            <Badge variant={profileCompletion >= 85 ? 'green' : 'navy'}>
              {profileCompletion}% Ready
            </Badge>
          </div>

          <ProgressBar value={profileCompletion} label="Profile Completeness" />

          <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3.5 text-xs">
            <div>
              <span className="text-slate-500">Email</span>
              <p className="truncate font-semibold text-navy-900">{currentUser?.email}</p>
            </div>
            <div>
              <span className="text-slate-500">Portfolio / Certs</span>
              <p className="font-semibold text-navy-900">
                {portfolio.length} Projects • {certifications.length} Certs
              </p>
            </div>
          </div>

          <ul className="space-y-2 text-xs text-slate-600">
            <li className="flex items-center justify-between">
              <span>Skills Listed (4+)</span>
              <Badge variant={skills.length >= 4 ? 'green' : 'amber'}>
                {skills.length >= 4 ? 'Complete' : `${skills.length}/4`}
              </Badge>
            </li>
            <li className="flex items-center justify-between">
              <span>Digital Portfolio Projects</span>
              <Badge variant={portfolio.length >= 1 ? 'green' : 'amber'}>
                {portfolio.length >= 1 ? 'Complete' : 'Add Project'}
              </Badge>
            </li>
            <li className="flex items-center justify-between">
              <span>Certifications & Achievements</span>
              <Badge variant={certifications.length + achievements.length >= 1 ? 'green' : 'amber'}>
                {certifications.length + achievements.length >= 1 ? 'Complete' : 'Add Record'}
              </Badge>
            </li>
          </ul>

          <form onSubmit={handleSaveProfileDetails} className="space-y-3 border-t border-slate-100 pt-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Department</label>
                <input
                  type="text"
                  value={currentUser?.department || ''}
                  onChange={(e) => updateCurrentUserProfile({ department: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Semester</label>
                <input
                  type="text"
                  value={currentUser?.semester || ''}
                  onChange={(e) => updateCurrentUserProfile({ semester: e.target.value })}
                  placeholder="e.g., 6th Semester"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs focus:border-navy-700 focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Academic Bio</label>
              <textarea
                rows={2}
                value={currentUser?.bio || ''}
                onChange={(e) => updateCurrentUserProfile({ bio: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs focus:border-navy-700 focus:outline-none"
              />
            </div>
            <div className="flex items-center justify-between">
              <button
                type="submit"
                className="rounded-lg bg-navy-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-navy-800"
              >
                Save Profile
              </button>
              {profileSaved && (
                <span className="text-xs font-semibold text-emerald-700">Profile saved!</span>
              )}
            </div>
          </form>
        </div>

        {/* Skills Overview */}
        <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ClipboardCheck className="h-5 w-5 text-navy-900" />
                <h3 className="text-base font-bold text-navy-900">Skills Overview</h3>
              </div>
              <div className="flex gap-3 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => onNavigateTab('assessment')}
                  className="text-navy-700 hover:underline"
                >
                  Run Assessment →
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateTab('gap-analysis')}
                  className="text-navy-700 hover:underline"
                >
                  Gap Analysis →
                </button>
              </div>
            </div>

            <div className="mt-4 space-y-3.5">
              {skills.map((skill) => (
                <div key={skill.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-800">{skill.name}</span>
                      <Badge variant={skill.category === 'soft' ? 'blue' : 'navy'}>
                        {skill.category === 'soft' ? 'Soft Skill' : 'Technical'}
                      </Badge>
                      {skill.verified ? (
                        <Badge variant="green">Verified</Badge>
                      ) : (
                        <Badge variant="slate">Self-rated</Badge>
                      )}
                    </div>
                    <span className="font-bold text-navy-900">{skill.level}%</span>
                  </div>
                  <ProgressBar value={skill.level} showPercent={false} />
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleAddSkill} className="mt-6 border-t border-slate-100 pt-4">
            <p className="mb-2 text-xs font-semibold text-slate-700">Add New Skill</p>
            {skillError && <p className="mb-2 text-xs text-rose-600">{skillError}</p>}
            <div className="flex flex-wrap gap-2">
              <input
                type="text"
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                placeholder="e.g., Git & CI/CD"
                className="flex-1 min-w-[150px] rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-navy-700 focus:outline-none"
              />
              <select
                value={newSkillCategory}
                onChange={(e) => setNewSkillCategory(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs focus:border-navy-700 focus:outline-none"
              >
                <option value="technical">Technical</option>
                <option value="soft">Soft Skill</option>
              </select>
              <input
                type="number"
                min={10}
                max={100}
                value={newSkillLevel}
                onChange={(e) => setNewSkillLevel(e.target.value)}
                className="w-20 rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-navy-700 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-800"
              >
                <Plus className="h-3.5 w-3.5" />
                Add
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Recommended Opportunities Preview */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-navy-900">
              Recommended Opportunities (Rule-Based Skill Match)
            </h3>
            <p className="text-xs text-slate-500">
              Matched by comparing your recorded skills against opportunity requirements.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('internships')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-navy-700 hover:underline"
          >
            View All Opportunities
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {recommendedOpportunities.map((opp) => {
            const alreadyApplied = myApplications.some((a) => a.opportunityId === opp.id);
            return (
              <div
                key={opp.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 p-4 hover:border-navy-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant={opp.type === 'internship' ? 'blue' : 'navy'}>
                      {opp.type.toUpperCase()}
                    </Badge>
                    <Badge variant="green">{opp.computedMatch}% Match</Badge>
                  </div>
                  <h4 className="mt-2.5 text-sm font-bold text-navy-900">{opp.title}</h4>
                  <p className="text-xs text-slate-500">
                    {opp.company} • {opp.location}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-navy-800">{opp.stipendOrSalary}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100">
                  {alreadyApplied ? (
                    <span className="text-xs font-semibold text-emerald-700">Already Applied</span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onApplyClick(opp)}
                      className="w-full rounded-lg bg-navy-900 px-3 py-2 text-xs font-semibold text-white hover:bg-navy-800"
                    >
                      Quick Apply
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
