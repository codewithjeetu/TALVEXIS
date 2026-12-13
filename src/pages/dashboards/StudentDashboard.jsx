import React, { useState } from 'react';
import {
  LayoutDashboard,
  ClipboardCheck,
  BarChart3,
  Compass,
  Briefcase,
  Award,
  BookOpen,
  FolderGit2,
  ListChecks,
} from 'lucide-react';
import DashboardLayout from '../../components/common/DashboardLayout';
import Modal from '../../components/common/Modal';
import StudentOverview from '../../components/student/StudentOverview';
import SkillAssessmentModule from '../../components/student/SkillAssessmentModule';
import SkillGapAnalysisModule from '../../components/student/SkillGapAnalysisModule';
import CareerRecommendationsModule from '../../components/student/CareerRecommendationsModule';
import InternshipPortalModule from '../../components/student/InternshipPortalModule';
import JobPortalModule from '../../components/student/JobPortalModule';
import LearningRecommendationsModule from '../../components/student/LearningRecommendationsModule';
import DigitalPortfolioModule from '../../components/student/DigitalPortfolioModule';
import ApplicationTrackingModule from '../../components/student/ApplicationTrackingModule';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'assessment', label: 'Skill Assessment', icon: ClipboardCheck },
  { id: 'gap-analysis', label: 'Skill Gap Analysis', icon: BarChart3 },
  { id: 'careers', label: 'Career Recommendations', icon: Compass },
  { id: 'internships', label: 'Internship Portal', icon: Briefcase },
  { id: 'jobs', label: 'Job Portal', icon: Award },
  { id: 'learning', label: 'Learning Paths', icon: BookOpen },
  { id: 'portfolio', label: 'Digital Portfolio', icon: FolderGit2 },
  { id: 'applications', label: 'Application Tracking', icon: ListChecks },
];

export default function StudentDashboard() {
  const { currentUser, updateCurrentUserProfile } = useAuth();
  const { opportunities, applications, applyToOpportunity } = useData();

  const [activeTab, setActiveTab] = useState('overview');
  const [assessmentResult, setAssessmentResult] = useState(null);

  // Shared Apply Modal state
  const [applyingOpp, setApplyingOpp] = useState(null);
  const [coverNote, setCoverNote] = useState('');
  const [applyFeedback, setApplyFeedback] = useState('');

  const myApplications = applications.filter((a) => a.studentId === currentUser?.id);

  const openApplyModal = (opp) => {
    setApplyingOpp(opp);
    setCoverNote('');
    setApplyFeedback('');
  };

  const handleApplySubmit = (e) => {
    e.preventDefault();
    if (!coverNote.trim() || coverNote.trim().length < 10) {
      setApplyFeedback('Please write a brief statement of fit (at least 10 characters).');
      return;
    }

    const res = applyToOpportunity({
      opportunityId: applyingOpp.id,
      student: currentUser,
      coverNote: coverNote.trim(),
    });

    if (!res.ok) {
      setApplyFeedback(res.error);
      return;
    }

    setApplyingOpp(null);
    setCoverNote('');
    setApplyFeedback('');
    setActiveTab('applications');
  };

  return (
    <DashboardLayout
      tabs={TABS}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      roleLabel="Student"
    >
      {activeTab === 'overview' && (
        <StudentOverview
          currentUser={currentUser}
          updateCurrentUserProfile={updateCurrentUserProfile}
          opportunities={opportunities}
          myApplications={myApplications}
          onNavigateTab={setActiveTab}
          onApplyClick={openApplyModal}
        />
      )}

      {activeTab === 'assessment' && (
        <SkillAssessmentModule
          currentUser={currentUser}
          updateCurrentUserProfile={updateCurrentUserProfile}
          assessmentResult={assessmentResult}
          setAssessmentResult={setAssessmentResult}
          onNavigateTab={setActiveTab}
        />
      )}

      {activeTab === 'gap-analysis' && (
        <SkillGapAnalysisModule
          currentUser={currentUser}
          onNavigateTab={setActiveTab}
        />
      )}

      {activeTab === 'careers' && (
        <CareerRecommendationsModule
          currentUser={currentUser}
          assessmentResult={assessmentResult}
          onNavigateTab={setActiveTab}
        />
      )}

      {activeTab === 'internships' && (
        <InternshipPortalModule
          currentUser={currentUser}
          opportunities={opportunities}
          myApplications={myApplications}
          onApplyClick={openApplyModal}
        />
      )}

      {activeTab === 'jobs' && (
        <JobPortalModule
          currentUser={currentUser}
          opportunities={opportunities}
          myApplications={myApplications}
          onApplyClick={openApplyModal}
        />
      )}

      {activeTab === 'learning' && (
        <LearningRecommendationsModule
          currentUser={currentUser}
          updateCurrentUserProfile={updateCurrentUserProfile}
          onNavigateTab={setActiveTab}
        />
      )}

      {activeTab === 'portfolio' && (
        <DigitalPortfolioModule
          currentUser={currentUser}
          updateCurrentUserProfile={updateCurrentUserProfile}
        />
      )}

      {activeTab === 'applications' && (
        <ApplicationTrackingModule
          myApplications={myApplications}
          opportunities={opportunities}
          onNavigateTab={setActiveTab}
        />
      )}

      {/* Shared Application Modal */}
      <Modal
        isOpen={Boolean(applyingOpp)}
        onClose={() => setApplyingOpp(null)}
        title={`Apply: ${applyingOpp?.title || ''}`}
      >
        <form onSubmit={handleApplySubmit} className="space-y-4">
          <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
            <p>
              <strong className="text-navy-900">Organization:</strong> {applyingOpp?.company}
            </p>
            <p className="mt-1">
              <strong className="text-navy-900">Applicant:</strong> {currentUser?.name} (
              {currentUser?.department})
            </p>
          </div>
          {applyFeedback && (
            <p className="text-xs font-semibold text-rose-600">{applyFeedback}</p>
          )}
          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Cover Note / Statement of Fit *
            </label>
            <textarea
              rows={4}
              value={coverNote}
              onChange={(e) => setCoverNote(e.target.value)}
              placeholder="Explain why your skills and projects fit this opportunity..."
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-navy-700 focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setApplyingOpp(null)}
              className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800"
            >
              Submit Application
            </button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
