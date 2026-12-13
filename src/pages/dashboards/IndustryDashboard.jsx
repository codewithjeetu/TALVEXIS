import React, { useState } from 'react';
import {
  Building2,
  Briefcase,
  FilePlus2,
  FolderKanban,
  Users,
  GraduationCap,
  CheckCircle2,
  Eye,
} from 'lucide-react';
import DashboardLayout from '../../components/common/DashboardLayout';
import StatCard from '../../components/common/StatCard';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';

const TABS = [
  { id: 'profile', label: 'Company Profile', icon: Building2 },
  { id: 'post-internship', label: 'Post Internships', icon: FilePlus2 },
  { id: 'post-job', label: 'Post Jobs', icon: Briefcase },
  { id: 'post-project', label: 'Industry Projects', icon: FolderKanban },
  { id: 'applications', label: 'Manage Applications', icon: Users },
  { id: 'training', label: 'Training Programs', icon: GraduationCap },
];

export default function IndustryDashboard() {
  const { currentUser, updateCurrentUserProfile, users } = useAuth();
  const {
    opportunities,
    applications,
    trainingPrograms,
    addOpportunity,
    updateApplicationStatus,
    addTrainingProgram,
  } = useData();

  const [activeTab, setActiveTab] = useState('profile');
  const [profileSaved, setProfileSaved] = useState(false);

  // Reusable opportunity post form state
  const [oppForm, setOppForm] = useState({
    title: '',
    location: '',
    duration: '',
    stipendOrSalary: '',
    requiredSkills: '',
    description: '',
  });
  const [oppErrors, setOppErrors] = useState({});
  const [oppSuccess, setOppSuccess] = useState('');

  // Candidate profile modal
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  // Training program form
  const [trainingForm, setTrainingForm] = useState({
    title: '',
    duration: '',
    mode: 'Live Online',
    seats: 50,
    skillsCovered: '',
  });
  const [trainingError, setTrainingError] = useState('');

  const myOpportunities = opportunities.filter(
    (o) => o.company === currentUser?.organization || o.companyId === currentUser?.id
  );
  const myOppIds = new Set(myOpportunities.map((o) => o.id));
  const incomingApplications = applications.filter((a) => myOppIds.has(a.opportunityId));

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 3000);
  };

  const handlePostOpportunity = (e, type) => {
    e.preventDefault();
    setOppSuccess('');
    const errs = {};
    if (!oppForm.title.trim()) errs.title = 'Title is required.';
    if (!oppForm.location.trim()) errs.location = 'Location is required.';
    if (!oppForm.duration.trim()) errs.duration = 'Duration / Type is required.';
    if (!oppForm.stipendOrSalary.trim()) errs.stipendOrSalary = 'Compensation / Grant is required.';
    if (!oppForm.description.trim() || oppForm.description.trim().length < 15) {
      errs.description = 'Description must be at least 15 characters.';
    }

    setOppErrors(errs);
    if (Object.keys(errs).length > 0) return;

    addOpportunity({
      type,
      title: oppForm.title.trim(),
      company: currentUser?.organization || 'Industry Partner',
      companyId: currentUser?.id,
      location: oppForm.location.trim(),
      duration: oppForm.duration.trim(),
      stipendOrSalary: oppForm.stipendOrSalary.trim(),
      requiredSkills: oppForm.requiredSkills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      description: oppForm.description.trim(),
      status: currentUser?.verified ? 'approved' : 'pending',
    });

    setOppForm({
      title: '',
      location: '',
      duration: '',
      stipendOrSalary: '',
      requiredSkills: '',
      description: '',
    });
    setOppSuccess(
      currentUser?.verified
        ? `${type.charAt(0).toUpperCase() + type.slice(1)} published to student portals!`
        : 'Submitted! It will go live once Admin verifies your company.'
    );
  };

  const handleAddTraining = (e) => {
    e.preventDefault();
    setTrainingError('');
    if (!trainingForm.title.trim() || !trainingForm.duration.trim()) {
      setTrainingError('Program title and duration are required.');
      return;
    }
    addTrainingProgram({
      title: trainingForm.title.trim(),
      company: currentUser?.organization,
      duration: trainingForm.duration.trim(),
      mode: trainingForm.mode,
      seats: Number(trainingForm.seats) || 40,
      skillsCovered: trainingForm.skillsCovered
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    });
    setTrainingForm({
      title: '',
      duration: '',
      mode: 'Live Online',
      seats: 50,
      skillsCovered: '',
    });
  };

  const openCandidateProfile = (app) => {
    const fullStudent = users.find((u) => u.id === app.studentId);
    setSelectedCandidate({
      name: app.studentName,
      email: app.studentEmail,
      coverNote: app.coverNote,
      organization: fullStudent?.organization || 'Partner Campus',
      department: fullStudent?.department || 'Engineering',
      skills: fullStudent?.skills || app.studentSkills.map((s) => ({ name: s, level: 75 })),
      portfolio: fullStudent?.portfolio || [],
    });
  };

  const renderPostForm = (type, heading, labels) => (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-navy-900">{heading}</h2>
        <p className="mt-1 text-xs text-slate-500">
          Published opportunities appear directly on Student dashboards.
        </p>

        {oppSuccess && (
          <div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800">
            <CheckCircle2 className="h-4 w-4" />
            {oppSuccess}
          </div>
        )}

        <form onSubmit={(e) => handlePostOpportunity(e, type)} className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700">{labels.title} *</label>
            <input
              type="text"
              value={oppForm.title}
              onChange={(e) => setOppForm({ ...oppForm, title: e.target.value })}
              placeholder={labels.titlePh}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-700 focus:outline-none"
            />
            {oppErrors.title && <p className="mt-1 text-xs text-rose-600">{oppErrors.title}</p>}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700">Location *</label>
              <input
                type="text"
                value={oppForm.location}
                onChange={(e) => setOppForm({ ...oppForm, location: e.target.value })}
                placeholder="Bengaluru / Remote"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
              />
              {oppErrors.location && (
                <p className="mt-1 text-xs text-rose-600">{oppErrors.location}</p>
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Duration *</label>
              <input
                type="text"
                value={oppForm.duration}
                onChange={(e) => setOppForm({ ...oppForm, duration: e.target.value })}
                placeholder={labels.durationPh}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
              />
              {oppErrors.duration && (
                <p className="mt-1 text-xs text-rose-600">{oppErrors.duration}</p>
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                {labels.compLabel} *
              </label>
              <input
                type="text"
                value={oppForm.stipendOrSalary}
                onChange={(e) => setOppForm({ ...oppForm, stipendOrSalary: e.target.value })}
                placeholder={labels.compPh}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
              />
              {oppErrors.stipendOrSalary && (
                <p className="mt-1 text-xs text-rose-600">{oppErrors.stipendOrSalary}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Required Skills (comma separated)
            </label>
            <input
              type="text"
              value={oppForm.requiredSkills}
              onChange={(e) => setOppForm({ ...oppForm, requiredSkills: e.target.value })}
              placeholder="React.js, Python, SQL"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-700 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">Description *</label>
            <textarea
              rows={4}
              value={oppForm.description}
              onChange={(e) => setOppForm({ ...oppForm, description: e.target.value })}
              placeholder="Outline key responsibilities, deliverables, and learning outcomes..."
              className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-700 focus:outline-none"
            />
            {oppErrors.description && (
              <p className="mt-1 text-xs text-rose-600">{oppErrors.description}</p>
            )}
          </div>

          <button
            type="submit"
            className="rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
          >
            Publish {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        </form>
      </div>

      <div className="lg:col-span-5 space-y-3">
        <h3 className="text-sm font-bold text-navy-900">
          Your Active {type.charAt(0).toUpperCase() + type.slice(1)}s
        </h3>
        {myOpportunities
          .filter((o) => o.type === type)
          .map((o) => (
            <div key={o.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-bold text-navy-900">{o.title}</p>
                <Badge variant={o.status === 'approved' ? 'green' : 'amber'}>{o.status}</Badge>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                {o.location} • {o.duration} • {o.stipendOrSalary}
              </p>
            </div>
          ))}
      </div>
    </div>
  );

  return (
    <DashboardLayout
      tabs={TABS}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      roleLabel="Industry"
    >
      {/* COMPANY PROFILE TAB */}
      {activeTab === 'profile' && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard
              title="Posted Opportunities"
              value={myOpportunities.length}
              subtitle="Internships, jobs & projects"
              icon={Briefcase}
            />
            <StatCard
              title="Total Applicants"
              value={incomingApplications.length}
              subtitle="Across your active listings"
              icon={Users}
            />
            <StatCard
              title="Training Programs"
              value={trainingPrograms.length}
              subtitle="Industry-led student cohorts"
              icon={GraduationCap}
            />
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-navy-900">Company Profile</h2>
              <Badge variant={currentUser?.verified ? 'green' : 'amber'}>
                {currentUser?.verified ? 'Verified Industry Partner' : 'Verification Pending'}
              </Badge>
            </div>

            {profileSaved && (
              <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800">
                Company profile updated successfully.
              </div>
            )}

            <form onSubmit={handleSaveProfile} className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Company Name</label>
                <input
                  type="text"
                  value={currentUser?.organization || ''}
                  onChange={(e) => updateCurrentUserProfile({ organization: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Industry Sector</label>
                <input
                  type="text"
                  value={currentUser?.industrySector || ''}
                  onChange={(e) => updateCurrentUserProfile({ industrySector: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Headquarters</label>
                <input
                  type="text"
                  value={currentUser?.location || ''}
                  onChange={(e) => updateCurrentUserProfile({ location: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Primary Contact</label>
                <input
                  type="text"
                  value={currentUser?.name || ''}
                  onChange={(e) => updateCurrentUserProfile({ name: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700">About Organization</label>
                <textarea
                  rows={3}
                  value={currentUser?.bio || ''}
                  onChange={(e) => updateCurrentUserProfile({ bio: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div>
                <button
                  type="submit"
                  className="rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {activeTab === 'post-internship' &&
        renderPostForm('internship', 'Post a Student Internship', {
          title: 'Internship Role Title',
          titlePh: 'e.g., Backend Cloud Intern',
          durationPh: 'e.g., 6 Months',
          compLabel: 'Monthly Stipend',
          compPh: 'e.g., ₹25,000 / month',
        })}

      {activeTab === 'post-job' &&
        renderPostForm('job', 'Post a Full-Time Graduate Job', {
          title: 'Job Title',
          titlePh: 'e.g., Associate Software Engineer',
          durationPh: 'Full-time',
          compLabel: 'Annual Package',
          compPh: 'e.g., ₹8.0 LPA',
        })}

      {activeTab === 'post-project' &&
        renderPostForm('project', 'Post an Industry Capstone Project', {
          title: 'Project Title',
          titlePh: 'e.g., Real-time Anomaly Detection Dashboard',
          durationPh: 'e.g., 12 Weeks',
          compLabel: 'Grant / Recognition',
          compPh: 'e.g., ₹20,000 Grant + Certificate',
        })}

      {/* MANAGE APPLICATIONS TAB */}
      {activeTab === 'applications' && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-navy-900">Manage Candidate Applications</h2>
          <p className="mt-1 text-sm text-slate-500">
            Review student applicants, inspect their verified portfolios, and update hiring status.
          </p>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
                <tr>
                  <th className="py-3 pr-4">Candidate</th>
                  <th className="py-3 pr-4">Opportunity</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {incomingApplications.map((app) => {
                  const opp = opportunities.find((o) => o.id === app.opportunityId);
                  return (
                    <tr key={app.id}>
                      <td className="py-3.5 pr-4">
                        <p className="font-semibold text-navy-900">{app.studentName}</p>
                        <p className="text-xs text-slate-500">{app.studentEmail}</p>
                      </td>
                      <td className="py-3.5 pr-4 text-slate-700">{opp?.title || 'Role'}</td>
                      <td className="py-3.5 pr-4">
                        <select
                          value={app.status}
                          onChange={(e) => updateApplicationStatus(app.id, e.target.value)}
                          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900 focus:border-navy-700 focus:outline-none"
                        >
                          <option value="Applied">Applied</option>
                          <option value="Shortlisted">Shortlisted</option>
                          <option value="Accepted">Accepted</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </td>
                      <td className="py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => openCandidateProfile(app)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-navy-200 px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-navy-50"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View Profile
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {incomingApplications.length === 0 && (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-sm text-slate-500">
                      No applications received yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TRAINING PROGRAMS TAB */}
      {activeTab === 'training' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-base font-bold text-navy-900">Launch Training Program</h3>
            {trainingError && <p className="mt-2 text-xs text-rose-600">{trainingError}</p>}
            <form onSubmit={handleAddTraining} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Program Title *</label>
                <input
                  type="text"
                  value={trainingForm.title}
                  onChange={(e) => setTrainingForm({ ...trainingForm, title: e.target.value })}
                  placeholder="e.g., Modern DevOps Bootcamp"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Duration *</label>
                  <input
                    type="text"
                    value={trainingForm.duration}
                    onChange={(e) =>
                      setTrainingForm({ ...trainingForm, duration: e.target.value })
                    }
                    placeholder="e.g., 4 Weeks"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Mode</label>
                  <select
                    value={trainingForm.mode}
                    onChange={(e) => setTrainingForm({ ...trainingForm, mode: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
                  >
                    <option value="Live Online">Live Online</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="On-Campus">On-Campus</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Skills Covered (comma separated)
                </label>
                <input
                  type="text"
                  value={trainingForm.skillsCovered}
                  onChange={(e) =>
                    setTrainingForm({ ...trainingForm, skillsCovered: e.target.value })
                  }
                  placeholder="CI/CD, Containers, Cloud Basics"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
              >
                Create Training Cohort
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-base font-bold text-navy-900">Active Industry Training Programs</h3>
            {trainingPrograms.map((trn) => (
              <div key={trn.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-base font-bold text-navy-900">{trn.title}</h4>
                    <p className="text-xs text-slate-500">
                      {trn.company} • {trn.duration} • {trn.mode}
                    </p>
                  </div>
                  <Badge variant="blue">
                    {trn.enrolled} / {trn.seats} Enrolled
                  </Badge>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {trn.skillsCovered.map((s) => (
                    <Badge key={s} variant="navy">
                      {s}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW CANDIDATE PROFILE MODAL */}
      <Modal
        isOpen={Boolean(selectedCandidate)}
        onClose={() => setSelectedCandidate(null)}
        title="Candidate Profile"
        maxWidth="max-w-xl"
      >
        {selectedCandidate && (
          <div className="space-y-4">
            <div>
              <h4 className="text-lg font-bold text-navy-900">{selectedCandidate.name}</h4>
              <p className="text-xs text-slate-500">
                {selectedCandidate.organization} • {selectedCandidate.department}
              </p>
              <p className="text-xs text-slate-500">{selectedCandidate.email}</p>
            </div>

            <div className="rounded-lg bg-slate-50 p-3.5 text-sm text-slate-700">
              <p className="text-xs font-semibold uppercase text-slate-500">Cover Note</p>
              <p className="mt-1">{selectedCandidate.coverNote}</p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase text-slate-500">Skills</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {selectedCandidate.skills.map((s) => (
                  <Badge key={s.name} variant={s.verified ? 'green' : 'navy'}>
                    {s.name} ({s.level}%)
                  </Badge>
                ))}
              </div>
            </div>

            {selectedCandidate.portfolio.length > 0 && (
              <div>
                <p className="text-xs font-semibold uppercase text-slate-500">Portfolio Projects</p>
                <div className="mt-2 space-y-2">
                  {selectedCandidate.portfolio.map((p) => (
                    <div key={p.id} className="rounded-lg border border-slate-200 p-3">
                      <p className="text-sm font-semibold text-navy-900">{p.title}</p>
                      <p className="text-xs text-slate-600">{p.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
}
