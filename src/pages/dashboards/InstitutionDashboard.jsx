import React, { useState } from 'react';
import {
  Landmark,
  BarChart3,
  Briefcase,
  TrendingUp,
  Users,
  FileSpreadsheet,
  Download,
  Search,
} from 'lucide-react';
import DashboardLayout from '../../components/common/DashboardLayout';
import StatCard from '../../components/common/StatCard';
import ProgressBar from '../../components/common/ProgressBar';
import Badge from '../../components/common/Badge';
import { useAuth } from '../../context/AuthContext';
import {
  DEPARTMENT_SKILL_ANALYTICS,
  INSTITUTION_STUDENT_PROGRESS,
} from '../../data/mockData';

const TABS = [
  { id: 'profile', label: 'Institution Profile', icon: Landmark },
  { id: 'skill-analytics', label: 'Student Skill Analytics', icon: BarChart3 },
  { id: 'internships', label: 'Internship Participation', icon: Briefcase },
  { id: 'placements', label: 'Placement Statistics', icon: TrendingUp },
  { id: 'progress', label: 'Student Progress', icon: Users },
  { id: 'reports', label: 'Reports & Analytics', icon: FileSpreadsheet },
];

export default function InstitutionDashboard() {
  const { currentUser, updateCurrentUserProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [searchQuery, setSearchQuery] = useState('');
  const [profileSaved, setProfileSaved] = useState(false);

  const filteredStudents = INSTITUTION_STUDENT_PROGRESS.filter(
    (st) =>
      st.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      st.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 3000);
  };

  const handleDownloadCsvReport = () => {
    const headers = ['Department,Readiness(%),InternshipParticipation(%),PlacementRate(%)'];
    const rows = DEPARTMENT_SKILL_ANALYTICS.map(
      (d) => `${d.department},${d.readiness},${d.internshipParticipation},${d.placementRate}`
    );
    const blob = new Blob([[...headers, ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'talvexis-institution-sample-report.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <DashboardLayout
      tabs={TABS}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      roleLabel="Institution"
    >
      {/* INSTITUTION PROFILE */}
      {activeTab === 'profile' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-xs font-medium text-navy-900">
            Note: Campus analytics shown below use clearly labeled <strong>sample demonstration data</strong> for Phase 1 UI preview.
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Enrolled Students (Sample)"
              value={currentUser?.totalStudents || 1420}
              subtitle="Across 4 engineering departments"
              icon={Users}
            />
            <StatCard
              title="Avg. Skill Readiness (Sample)"
              value="76%"
              subtitle="Based on verified assessments"
              icon={BarChart3}
            />
            <StatCard
              title="Internship Rate (Sample)"
              value="67%"
              subtitle="Students in active internships"
              icon={Briefcase}
            />
            <StatCard
              title="Placement Rate (Sample)"
              value="75.5%"
              subtitle="2026–27 graduating cohort"
              icon={TrendingUp}
            />
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-navy-900">Institution Profile</h2>
            {profileSaved && (
              <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-800">
                Institution details updated.
              </div>
            )}
            <form onSubmit={handleSaveProfile} className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Institution Name</label>
                <input
                  type="text"
                  value={currentUser?.organization || ''}
                  onChange={(e) => updateCurrentUserProfile({ organization: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Accreditation</label>
                <input
                  type="text"
                  value={currentUser?.accreditation || 'NAAC A+ | Autonomous'}
                  onChange={(e) => updateCurrentUserProfile({ accreditation: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Coordinator Name</label>
                <input
                  type="text"
                  value={currentUser?.name || ''}
                  onChange={(e) => updateCurrentUserProfile({ name: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Location</label>
                <input
                  type="text"
                  value={currentUser?.location || 'Pune, India'}
                  onChange={(e) => updateCurrentUserProfile({ location: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
                >
                  Save Institution Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* STUDENT SKILL ANALYTICS */}
      {activeTab === 'skill-analytics' && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Department Skill Readiness (Sample)</h2>
              <p className="text-sm text-slate-500">
                Average technical assessment readiness per academic department.
              </p>
            </div>
            <Badge variant="blue">Sample Data</Badge>
          </div>
          <div className="space-y-4">
            {DEPARTMENT_SKILL_ANALYTICS.map((dept) => (
              <div key={dept.department} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <ProgressBar value={dept.readiness} label={dept.department} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* INTERNSHIP PARTICIPATION */}
      {activeTab === 'internships' && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-navy-900">
                Internship Participation by Department (Sample)
              </h2>
              <p className="text-sm text-slate-500">
                Percentage of eligible students actively placed in verified industry internships.
              </p>
            </div>
            <Badge variant="blue">Sample Data</Badge>
          </div>
          <div className="space-y-4">
            {DEPARTMENT_SKILL_ANALYTICS.map((dept) => (
              <div key={dept.department} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <ProgressBar
                  value={dept.internshipParticipation}
                  label={dept.department}
                  color="bg-navy-700"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PLACEMENT STATISTICS */}
      {activeTab === 'placements' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-navy-900">Placement Statistics (Sample Figures)</h2>
            <Badge variant="blue">Illustrative Demo Metrics</Badge>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard title="Offers Extended (Sample)" value="318" subtitle="Across 28 recruiting partners" />
            <StatCard title="Median Package (Sample)" value="₹7.4 LPA" subtitle="Engineering graduating batch" />
            <StatCard title="Internship-to-PPO (Sample)" value="38%" subtitle="Pre-placement conversions" />
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-navy-900">Department Placement Rate</h3>
            {DEPARTMENT_SKILL_ANALYTICS.map((dept) => (
              <ProgressBar
                key={dept.department}
                value={dept.placementRate}
                label={dept.department}
                color="bg-emerald-600"
              />
            ))}
          </div>
        </div>
      )}

      {/* STUDENT PROGRESS MONITORING */}
      {activeTab === 'progress' && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Student Progress Monitoring</h2>
              <p className="text-sm text-slate-500">
                Track profile completion, assessment averages, and internship outcomes.
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search student or branch..."
                className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-xs focus:border-navy-700 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
                <tr>
                  <th className="py-3 pr-4">Student</th>
                  <th className="py-3 pr-4">Department</th>
                  <th className="py-3 pr-4">Profile</th>
                  <th className="py-3 pr-4">Assessment Avg</th>
                  <th className="py-3">Internship Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredStudents.map((st) => (
                  <tr key={st.id}>
                    <td className="py-3.5 pr-4 font-semibold text-navy-900">
                      {st.name}
                      <span className="block text-xs font-normal text-slate-500">{st.year}</span>
                    </td>
                    <td className="py-3.5 pr-4 text-slate-600">{st.department}</td>
                    <td className="py-3.5 pr-4 font-medium text-navy-900">{st.profileCompletion}%</td>
                    <td className="py-3.5 pr-4 font-medium text-navy-900">{st.assessmentAvg}%</td>
                    <td className="py-3.5">
                      <Badge
                        variant={
                          st.internshipStatus.includes('Incomplete')
                            ? 'amber'
                            : st.internshipStatus.includes('Placed') ||
                              st.internshipStatus.includes('Completed')
                            ? 'green'
                            : 'blue'
                        }
                      >
                        {st.internshipStatus}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* REPORTS & ANALYTICS */}
      {activeTab === 'reports' && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Reports & Analytics Export</h2>
              <p className="text-sm text-slate-500">
                Download department-level readiness, internship, and placement summary as CSV.
              </p>
            </div>
            <button
              type="button"
              onClick={handleDownloadCsvReport}
              className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-navy-800"
            >
              <Download className="h-4 w-4" />
              Export CSV Report
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
                <tr>
                  <th className="py-3 pr-4">Department</th>
                  <th className="py-3 pr-4">Readiness (Sample)</th>
                  <th className="py-3 pr-4">Internship Rate (Sample)</th>
                  <th className="py-3">Placement Rate (Sample)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {DEPARTMENT_SKILL_ANALYTICS.map((row) => (
                  <tr key={row.department}>
                    <td className="py-3 pr-4 font-semibold text-navy-900">{row.department}</td>
                    <td className="py-3 pr-4">{row.readiness}%</td>
                    <td className="py-3 pr-4">{row.internshipParticipation}%</td>
                    <td className="py-3">{row.placementRate}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
