import React, { useState } from 'react';
import {
  BookOpen,
  Briefcase,
  Award,
  FlaskConical,
  Users,
  Presentation,
  CheckCircle2,
} from 'lucide-react';
import DashboardLayout from '../../components/common/DashboardLayout';
import StatCard from '../../components/common/StatCard';
import Badge from '../../components/common/Badge';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';

const TABS = [
  { id: 'profile', label: 'Academic Profile', icon: BookOpen },
  { id: 'faculty-internships', label: 'Faculty Internships', icon: Briefcase },
  { id: 'fdp', label: 'Faculty Development', icon: Award },
  { id: 'research', label: 'Research Collaborations', icon: FlaskConical },
  { id: 'mentorship', label: 'Industry Mentorship', icon: Users },
  { id: 'workshops', label: 'Workshops & Lectures', icon: Presentation },
];

export default function AcademicianDashboard() {
  const { currentUser, updateCurrentUserProfile } = useAuth();
  const {
    facultyInternships,
    fdpPrograms,
    researchCollabs,
    mentorshipRequests,
    workshops,
    applyFacultyInternship,
    toggleFdpEnrollment,
    addResearchCollab,
    addMentorshipRequest,
    addWorkshop,
  } = useData();

  const [activeTab, setActiveTab] = useState('profile');
  const [profileSaved, setProfileSaved] = useState(false);

  const [collabForm, setCollabForm] = useState({ title: '', partner: '', funding: '' });
  const [collabError, setCollabError] = useState('');

  const [mentorForm, setMentorForm] = useState({ topic: '', industryPartner: '' });
  const [mentorError, setMentorError] = useState('');

  const [workshopForm, setWorkshopForm] = useState({
    title: '',
    speaker: '',
    date: '',
    mode: 'Campus Auditorium + Live Stream',
    audience: 'B.Tech 3rd & 4th Year',
  });
  const [workshopError, setWorkshopError] = useState('');

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 3000);
  };

  const handleAddResearch = (e) => {
    e.preventDefault();
    if (!collabForm.title.trim() || !collabForm.partner.trim()) {
      setCollabError('Project title and industry partner are required.');
      return;
    }
    setCollabError('');
    addResearchCollab({
      title: collabForm.title.trim(),
      partner: collabForm.partner.trim(),
      leadFaculty: currentUser?.name,
      funding: collabForm.funding.trim() || 'Pending Proposal Review',
    });
    setCollabForm({ title: '', partner: '', funding: '' });
  };

  const handleAddMentorship = (e) => {
    e.preventDefault();
    if (!mentorForm.topic.trim() || !mentorForm.industryPartner.trim()) {
      setMentorError('Topic and preferred industry partner are required.');
      return;
    }
    setMentorError('');
    addMentorshipRequest({
      topic: mentorForm.topic.trim(),
      industryPartner: mentorForm.industryPartner.trim(),
    });
    setMentorForm({ topic: '', industryPartner: '' });
  };

  const handleAddWorkshop = (e) => {
    e.preventDefault();
    if (!workshopForm.title.trim() || !workshopForm.date) {
      setWorkshopError('Workshop title and proposed date are required.');
      return;
    }
    setWorkshopError('');
    addWorkshop({
      ...workshopForm,
      title: workshopForm.title.trim(),
      speaker: workshopForm.speaker.trim() || 'Industry Guest Speaker (TBD)',
    });
    setWorkshopForm({
      title: '',
      speaker: '',
      date: '',
      mode: 'Campus Auditorium + Live Stream',
      audience: 'B.Tech 3rd & 4th Year',
    });
  };

  return (
    <DashboardLayout
      tabs={TABS}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      roleLabel="Academician"
    >
      {/* ACADEMIC PROFILE TAB */}
      {activeTab === 'profile' && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard
              title="Research Collaborations"
              value={researchCollabs.length}
              subtitle="Joint academia-industry R&D"
              icon={FlaskConical}
            />
            <StatCard
              title="Enrolled FDPs"
              value={fdpPrograms.filter((f) => f.enrolled).length}
              subtitle="Faculty Development Programs"
              icon={Award}
            />
            <StatCard
              title="Workshops & Lectures"
              value={workshops.length}
              subtitle="Industry guest sessions"
              icon={Presentation}
            />
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-navy-900">Academic Profile</h2>
            {profileSaved && (
              <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-800">
                Academic profile saved.
              </div>
            )}
            <form onSubmit={handleSaveProfile} className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Full Name</label>
                <input
                  type="text"
                  value={currentUser?.name || ''}
                  onChange={(e) => updateCurrentUserProfile({ name: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Institution</label>
                <input
                  type="text"
                  value={currentUser?.organization || ''}
                  onChange={(e) => updateCurrentUserProfile({ organization: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Department</label>
                <input
                  type="text"
                  value={currentUser?.department || ''}
                  onChange={(e) => updateCurrentUserProfile({ department: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Designation</label>
                <input
                  type="text"
                  value={currentUser?.designation || 'Associate Professor'}
                  onChange={(e) => updateCurrentUserProfile({ designation: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700">
                  Academic & Research Focus
                </label>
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
                  Update Academic Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* FACULTY INTERNSHIPS */}
      {activeTab === 'faculty-internships' && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-navy-900">Faculty Industry Internships</h2>
            <p className="text-sm text-slate-500">
              Short-term industry sabbaticals and fellowships to align coursework with modern
              engineering practice.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {facultyInternships.map((fi) => (
              <div key={fi.id} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-navy-900">{fi.title}</h3>
                    <p className="text-xs font-medium text-slate-500">
                      {fi.company} • {fi.duration}
                    </p>
                  </div>
                  <Badge variant={fi.status === 'Applied' ? 'green' : 'blue'}>{fi.status}</Badge>
                </div>
                <p className="mt-3 text-sm text-slate-600">{fi.focus}</p>
                <p className="mt-2 text-xs font-semibold text-navy-900">{fi.stipend}</p>

                <div className="mt-4 pt-3 border-t border-slate-100">
                  {fi.status === 'Applied' ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" />
                      Fellowship Application Submitted
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => applyFacultyInternship(fi.id)}
                      className="rounded-lg bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800"
                    >
                      Apply for Immersion
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FACULTY DEVELOPMENT PROGRAMS */}
      {activeTab === 'fdp' && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-navy-900">Faculty Development Programs (FDPs)</h2>
            <p className="text-sm text-slate-500">
              Credit-bearing workshops co-hosted by industry engineering leaders and academic cells.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {fdpPrograms.map((fdp) => (
              <div key={fdp.id} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-start justify-between gap-2">
                  <Badge variant="navy">{fdp.credits}</Badge>
                  <Badge variant={fdp.enrolled ? 'green' : 'slate'}>
                    {fdp.enrolled ? 'Enrolled' : 'Open'}
                  </Badge>
                </div>
                <h3 className="mt-3 text-base font-bold text-navy-900">{fdp.title}</h3>
                <p className="mt-1 text-xs text-slate-500">
                  {fdp.organizer} • {fdp.dates}
                </p>
                <button
                  type="button"
                  onClick={() => toggleFdpEnrollment(fdp.id)}
                  className={`mt-5 rounded-lg px-4 py-2 text-xs font-semibold transition ${
                    fdp.enrolled
                      ? 'border border-slate-200 text-slate-700 hover:bg-slate-50'
                      : 'bg-navy-900 text-white hover:bg-navy-800'
                  }`}
                >
                  {fdp.enrolled ? 'Cancel Enrollment' : 'Enroll in FDP'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RESEARCH COLLABORATIONS */}
      {activeTab === 'research' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-base font-bold text-navy-900">Propose Research Collaboration</h3>
            {collabError && <p className="mt-2 text-xs text-rose-600">{collabError}</p>}
            <form onSubmit={handleAddResearch} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Project Title *</label>
                <input
                  type="text"
                  value={collabForm.title}
                  onChange={(e) => setCollabForm({ ...collabForm, title: e.target.value })}
                  placeholder="e.g., Edge AI for Predictive Maintenance"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Target Industry Partner *
                </label>
                <input
                  type="text"
                  value={collabForm.partner}
                  onChange={(e) => setCollabForm({ ...collabForm, partner: e.target.value })}
                  placeholder="e.g., NexaCloud Systems"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Estimated Grant / Scope
                </label>
                <input
                  type="text"
                  value={collabForm.funding}
                  onChange={(e) => setCollabForm({ ...collabForm, funding: e.target.value })}
                  placeholder="e.g., ₹3.5 Lakhs (6-Month Pilot)"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
              >
                Submit Research Proposal
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-base font-bold text-navy-900">Active & Proposed Collaborations</h3>
            {researchCollabs.map((res) => (
              <div key={res.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-base font-bold text-navy-900">{res.title}</h4>
                    <p className="text-xs text-slate-500">
                      Partner: {res.partner} • Lead: {res.leadFaculty}
                    </p>
                  </div>
                  <Badge variant="blue">{res.stage}</Badge>
                </div>
                <p className="mt-2 text-xs font-semibold text-navy-700">{res.funding}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* INDUSTRY MENTORSHIP */}
      {activeTab === 'mentorship' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-base font-bold text-navy-900">Request Industry Mentorship</h3>
            <p className="mt-1 text-xs text-slate-500">
              Pair student capstone groups or lab curricula with an industry practitioner.
            </p>
            {mentorError && <p className="mt-2 text-xs text-rose-600">{mentorError}</p>}
            <form onSubmit={handleAddMentorship} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Mentorship Topic *</label>
                <input
                  type="text"
                  value={mentorForm.topic}
                  onChange={(e) => setMentorForm({ ...mentorForm, topic: e.target.value })}
                  placeholder="e.g., MLOps Capstone Review"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Preferred Industry Partner *
                </label>
                <input
                  type="text"
                  value={mentorForm.industryPartner}
                  onChange={(e) =>
                    setMentorForm({ ...mentorForm, industryPartner: e.target.value })
                  }
                  placeholder="e.g., NexaCloud Systems"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
              >
                Request Industry Mentor
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <h3 className="text-base font-bold text-navy-900">Mentorship Matches</h3>
            {mentorshipRequests.map((m) => (
              <div
                key={m.id}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div>
                  <h4 className="text-sm font-bold text-navy-900">{m.topic}</h4>
                  <p className="text-xs text-slate-500">Partner: {m.industryPartner}</p>
                </div>
                <Badge variant={m.status === 'Matched' ? 'green' : 'amber'}>{m.status}</Badge>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* WORKSHOPS & GUEST LECTURES */}
      {activeTab === 'workshops' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-base font-bold text-navy-900">Schedule Workshop / Guest Lecture</h3>
            {workshopError && <p className="mt-2 text-xs text-rose-600">{workshopError}</p>}
            <form onSubmit={handleAddWorkshop} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Session Title *</label>
                <input
                  type="text"
                  value={workshopForm.title}
                  onChange={(e) => setWorkshopForm({ ...workshopForm, title: e.target.value })}
                  placeholder="e.g., Scalable API Design Workshop"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Invited Speaker / Organization
                </label>
                <input
                  type="text"
                  value={workshopForm.speaker}
                  onChange={(e) => setWorkshopForm({ ...workshopForm, speaker: e.target.value })}
                  placeholder="e.g., Senior Architect, NexaCloud"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Date *</label>
                  <input
                    type="date"
                    value={workshopForm.date}
                    onChange={(e) => setWorkshopForm({ ...workshopForm, date: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Mode</label>
                  <select
                    value={workshopForm.mode}
                    onChange={(e) => setWorkshopForm({ ...workshopForm, mode: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
                  >
                    <option value="Campus Auditorium + Live Stream">Hybrid</option>
                    <option value="Virtual Seminar">Virtual Seminar</option>
                    <option value="On-Campus Lab">On-Campus Lab</option>
                  </select>
                </div>
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
              >
                Request Session
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <h3 className="text-base font-bold text-navy-900">Upcoming Workshops & Guest Lectures</h3>
            {workshops.map((w) => (
              <div key={w.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-navy-900">{w.title}</h4>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {w.speaker} • {w.date} • {w.mode}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">Target Audience: {w.audience}</p>
                  </div>
                  <Badge variant={w.status === 'Scheduled' ? 'green' : 'amber'}>{w.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
