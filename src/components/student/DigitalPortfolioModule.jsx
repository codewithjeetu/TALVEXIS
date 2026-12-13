import React, { useState } from 'react';
import {
  FolderGit2,
  Award,
  Trophy,
  Trash2,
  ExternalLink,
  GraduationCap,
  CheckCircle2,
} from 'lucide-react';
import Badge from '../common/Badge';

export default function DigitalPortfolioModule({ currentUser, updateCurrentUserProfile }) {
  const [subTab, setSubTab] = useState('projects'); // projects | certifications | achievements

  // Project form
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    techStack: '',
    link: '',
  });
  const [projectError, setProjectError] = useState('');

  // Certification form
  const [certForm, setCertForm] = useState({
    title: '',
    issuer: '',
    issuedDate: '',
    credentialId: '',
  });
  const [certError, setCertError] = useState('');

  // Achievement form
  const [achForm, setAchForm] = useState({
    title: '',
    detail: '',
    date: '',
  });
  const [achError, setAchError] = useState('');

  const skills = currentUser?.skills || [];
  const technicalSkills = skills.filter((s) => s.category !== 'soft');
  const portfolio = currentUser?.portfolio || [];
  const certifications = currentUser?.certifications || [];
  const achievements = currentUser?.achievements || [];

  const handleAddProject = (e) => {
    e.preventDefault();
    setProjectError('');
    if (!projectForm.title.trim() || !projectForm.description.trim()) {
      setProjectError('Project title and description are required.');
      return;
    }
    const newItem = {
      id: `pf-${Date.now()}`,
      title: projectForm.title.trim(),
      description: projectForm.description.trim(),
      techStack: projectForm.techStack
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      link: projectForm.link.trim() || 'https://github.com/demo/project',
    };
    updateCurrentUserProfile({ portfolio: [newItem, ...portfolio] });
    setProjectForm({ title: '', description: '', techStack: '', link: '' });
  };

  const handleAddCert = (e) => {
    e.preventDefault();
    setCertError('');
    if (!certForm.title.trim() || !certForm.issuer.trim()) {
      setCertError('Certification title and issuing organization are required.');
      return;
    }
    const newCert = {
      id: `cert-${Date.now()}`,
      title: certForm.title.trim(),
      issuer: certForm.issuer.trim(),
      issuedDate: certForm.issuedDate || new Date().toISOString().slice(0, 7),
      credentialId: certForm.credentialId.trim() || 'Verified-Demo',
    };
    updateCurrentUserProfile({ certifications: [newCert, ...certifications] });
    setCertForm({ title: '', issuer: '', issuedDate: '', credentialId: '' });
  };

  const handleAddAchievement = (e) => {
    e.preventDefault();
    setAchError('');
    if (!achForm.title.trim() || !achForm.detail.trim()) {
      setAchError('Achievement title and summary are required.');
      return;
    }
    const newAch = {
      id: `ach-${Date.now()}`,
      title: achForm.title.trim(),
      detail: achForm.detail.trim(),
      date: achForm.date || new Date().toISOString().slice(0, 7),
    };
    updateCurrentUserProfile({ achievements: [newAch, ...achievements] });
    setAchForm({ title: '', detail: '', date: '' });
  };

  return (
    <div className="space-y-6">
      {/* Student Profile & Technical Skills Header Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-navy-900 text-white">
              <GraduationCap className="h-7 w-7" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-navy-900">{currentUser?.name}</h2>
              <p className="text-sm font-medium text-slate-600">
                {currentUser?.organization} • {currentUser?.department}
              </p>
              <p className="text-xs text-slate-500">
                {currentUser?.semester || 'Active Student'} • {currentUser?.email}
              </p>
              <p className="mt-2 max-w-2xl text-sm text-slate-600">{currentUser?.bio}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            <Badge variant="navy">{portfolio.length} Projects</Badge>
            <Badge variant="blue">{certifications.length} Certifications</Badge>
            <Badge variant="green">{achievements.length} Achievements</Badge>
          </div>
        </div>

        {/* Technical Skills Showcase */}
        <div className="mt-5 border-t border-slate-100 pt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Technical Skills
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {technicalSkills.map((sk) => (
              <Badge key={sk.name} variant={sk.verified ? 'green' : 'navy'}>
                {sk.verified && <CheckCircle2 className="h-3 w-3" />}
                {sk.name} ({sk.level}%)
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Portfolio Sub-navigation */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'projects', label: `Projects (${portfolio.length})`, icon: FolderGit2 },
          { id: 'certifications', label: `Certifications (${certifications.length})`, icon: Award },
          { id: 'achievements', label: `Achievements (${achievements.length})`, icon: Trophy },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                active
                  ? 'bg-navy-900 text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* PROJECTS SECTION */}
      {subTab === 'projects' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-base font-bold text-navy-900">Add Portfolio Project</h3>
            {projectError && <p className="mt-2 text-xs text-rose-600">{projectError}</p>}
            <form onSubmit={handleAddProject} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Project Title *</label>
                <input
                  type="text"
                  value={projectForm.title}
                  onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                  placeholder="e.g., Smart Attendance Tracker"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Description *</label>
                <textarea
                  rows={3}
                  value={projectForm.description}
                  onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                  placeholder="Describe the problem solved and your implementation"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Tech Stack (comma separated)
                </label>
                <input
                  type="text"
                  value={projectForm.techStack}
                  onChange={(e) => setProjectForm({ ...projectForm, techStack: e.target.value })}
                  placeholder="React.js, Node.js, PostgreSQL"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Repository / Live URL
                </label>
                <input
                  type="url"
                  value={projectForm.link}
                  onChange={(e) => setProjectForm({ ...projectForm, link: e.target.value })}
                  placeholder="https://github.com/username/repo"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
              >
                Add Project
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {portfolio.map((proj) => (
              <div key={proj.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-base font-bold text-navy-900">{proj.title}</h4>
                  <button
                    type="button"
                    onClick={() =>
                      updateCurrentUserProfile({
                        portfolio: portfolio.filter((p) => p.id !== proj.id),
                      })
                    }
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    title="Remove project"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-1.5 text-sm text-slate-600">{proj.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {proj.techStack.map((t) => (
                    <Badge key={t} variant="navy">
                      {t}
                    </Badge>
                  ))}
                </div>
                {proj.link && (
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-navy-700 hover:underline"
                  >
                    View Repository
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CERTIFICATIONS SECTION */}
      {subTab === 'certifications' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-base font-bold text-navy-900">Add Certification</h3>
            {certError && <p className="mt-2 text-xs text-rose-600">{certError}</p>}
            <form onSubmit={handleAddCert} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Certification Name *
                </label>
                <input
                  type="text"
                  value={certForm.title}
                  onChange={(e) => setCertForm({ ...certForm, title: e.target.value })}
                  placeholder="e.g., AWS Cloud Practitioner"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Issuing Organization *
                </label>
                <input
                  type="text"
                  value={certForm.issuer}
                  onChange={(e) => setCertForm({ ...certForm, issuer: e.target.value })}
                  placeholder="e.g., Coursera / NPTEL / NexaCloud"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Issue Date</label>
                  <input
                    type="month"
                    value={certForm.issuedDate}
                    onChange={(e) => setCertForm({ ...certForm, issuedDate: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Credential ID</label>
                  <input
                    type="text"
                    value={certForm.credentialId}
                    onChange={(e) => setCertForm({ ...certForm, credentialId: e.target.value })}
                    placeholder="CERT-2026-01"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
              >
                Add Certification
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {certifications.map((c) => (
              <div
                key={c.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div>
                  <Badge variant="blue">Certification</Badge>
                  <h4 className="mt-2 text-base font-bold text-navy-900">{c.title}</h4>
                  <p className="text-xs text-slate-500">
                    {c.issuer} • Issued {c.issuedDate} • ID: {c.credentialId}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateCurrentUserProfile({
                      certifications: certifications.filter((item) => item.id !== c.id),
                    })
                  }
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ACHIEVEMENTS SECTION */}
      {subTab === 'achievements' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-base font-bold text-navy-900">Add Achievement</h3>
            {achError && <p className="mt-2 text-xs text-rose-600">{achError}</p>}
            <form onSubmit={handleAddAchievement} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Achievement Title *
                </label>
                <input
                  type="text"
                  value={achForm.title}
                  onChange={(e) => setAchForm({ ...achForm, title: e.target.value })}
                  placeholder="e.g., Winner — Regional Coding Contest"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Details & Outcome *
                </label>
                <textarea
                  rows={3}
                  value={achForm.detail}
                  onChange={(e) => setAchForm({ ...achForm, detail: e.target.value })}
                  placeholder="Describe your achievement or recognition"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Date</label>
                <input
                  type="month"
                  value={achForm.date}
                  onChange={(e) => setAchForm({ ...achForm, date: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
              >
                Add Achievement
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {achievements.map((ach) => (
              <div
                key={ach.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div>
                  <Badge variant="green">Achievement</Badge>
                  <h4 className="mt-2 text-base font-bold text-navy-900">{ach.title}</h4>
                  <p className="mt-1 text-sm text-slate-600">{ach.detail}</p>
                  <p className="mt-1 text-xs text-slate-400">Date: {ach.date}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateCurrentUserProfile({
                      achievements: achievements.filter((item) => item.id !== ach.id),
                    })
                  }
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
