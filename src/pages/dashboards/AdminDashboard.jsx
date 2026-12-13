import React, { useState } from 'react';
import {
  Users,
  ShieldCheck,
  Building2,
  Briefcase,
  BarChart3,
  CheckCircle2,
  XCircle,
  Trash2,
} from 'lucide-react';
import DashboardLayout from '../../components/common/DashboardLayout';
import StatCard from '../../components/common/StatCard';
import Badge from '../../components/common/Badge';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { ROLE_LABELS } from '../../data/mockData';

const TABS = [
  { id: 'stats', label: 'Platform Statistics', icon: BarChart3 },
  { id: 'users', label: 'User Management', icon: Users },
  { id: 'roles', label: 'Role Management', icon: ShieldCheck },
  { id: 'verification', label: 'Industry Verification', icon: Building2 },
  { id: 'opportunities', label: 'Opportunity Management', icon: Briefcase },
];

export default function AdminDashboard() {
  const { users, adminUpdateUser } = useAuth();
  const {
    opportunities,
    applications,
    updateOpportunityStatus,
    deleteOpportunity,
  } = useData();

  const [activeTab, setActiveTab] = useState('stats');
  const [roleFilter, setRoleFilter] = useState('all');

  const industryUsers = users.filter((u) => u.role === 'industry');
  const filteredUsers =
    roleFilter === 'all' ? users : users.filter((u) => u.role === roleFilter);

  return (
    <DashboardLayout
      tabs={TABS}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      roleLabel="Admin"
    >
      {/* PLATFORM STATISTICS */}
      {activeTab === 'stats' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-xs font-medium text-navy-900">
            Live Session Metrics: Counts below reflect the active in-memory demo dataset in this Phase 1 portal.
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Registered Accounts"
              value={users.length}
              subtitle="Across all 5 portal roles"
              icon={Users}
            />
            <StatCard
              title="Pending Industry Checks"
              value={industryUsers.filter((i) => !i.verified).length}
              subtitle="Awaiting verification approval"
              icon={Building2}
            />
            <StatCard
              title="Total Opportunities"
              value={opportunities.length}
              subtitle="Internships, jobs & projects"
              icon={Briefcase}
            />
            <StatCard
              title="Total Applications"
              value={applications.length}
              subtitle="Submitted across campus"
              icon={BarChart3}
            />
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-base font-bold text-navy-900">User Distribution by Role</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-5">
              {Object.entries(ROLE_LABELS).map(([key, label]) => {
                const count = users.filter((u) => u.role === key).length;
                return (
                  <div
                    key={key}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center"
                  >
                    <p className="text-2xl font-bold text-navy-900">{count}</p>
                    <p className="mt-1 text-xs font-medium text-slate-600">{label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* USER MANAGEMENT */}
      {activeTab === 'users' && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-navy-900">User Management</h2>
              <p className="text-sm text-slate-500">
                Activate or suspend portal accounts across roles.
              </p>
            </div>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-navy-900 focus:border-navy-700 focus:outline-none"
            >
              <option value="all">All Roles</option>
              {Object.entries(ROLE_LABELS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
                <tr>
                  <th className="py-3 pr-4">User</th>
                  <th className="py-3 pr-4">Organization</th>
                  <th className="py-3 pr-4">Role</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredUsers.map((u) => (
                  <tr key={u.id}>
                    <td className="py-3.5 pr-4">
                      <p className="font-semibold text-navy-900">{u.name}</p>
                      <p className="text-xs text-slate-500">{u.email}</p>
                    </td>
                    <td className="py-3.5 pr-4 text-slate-600">{u.organization}</td>
                    <td className="py-3.5 pr-4">
                      <Badge variant="navy">{ROLE_LABELS[u.role]}</Badge>
                    </td>
                    <td className="py-3.5 pr-4">
                      <Badge variant={u.status === 'active' ? 'green' : 'red'}>{u.status}</Badge>
                    </td>
                    <td className="py-3.5 text-right">
                      {u.role !== 'admin' && (
                        <button
                          type="button"
                          onClick={() =>
                            adminUpdateUser(u.id, {
                              status: u.status === 'active' ? 'suspended' : 'active',
                            })
                          }
                          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50"
                        >
                          {u.status === 'active' ? 'Suspend' : 'Activate'}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ROLE MANAGEMENT */}
      {activeTab === 'roles' && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-navy-900">Role Management</h2>
          <p className="mt-1 text-sm text-slate-500">
            Reassign or verify user access roles across the platform.
          </p>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
                <tr>
                  <th className="py-3 pr-4">Account Name</th>
                  <th className="py-3 pr-4">Email</th>
                  <th className="py-3">Assigned Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.map((u) => (
                  <tr key={u.id}>
                    <td className="py-3.5 pr-4 font-semibold text-navy-900">{u.name}</td>
                    <td className="py-3.5 pr-4 text-slate-500">{u.email}</td>
                    <td className="py-3.5">
                      <select
                        value={u.role}
                        onChange={(e) => adminUpdateUser(u.id, { role: e.target.value })}
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-900 focus:border-navy-700 focus:outline-none"
                      >
                        {Object.entries(ROLE_LABELS).map(([k, v]) => (
                          <option key={k} value={k}>
                            {v}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* INDUSTRY VERIFICATION */}
      {activeTab === 'verification' && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-navy-900">Industry Partner Verification</h2>
            <p className="text-sm text-slate-500">
              Verify registered companies before their postings are promoted to students.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {industryUsers.map((ind) => (
              <div
                key={ind.id}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-navy-900">{ind.organization}</h3>
                    <p className="text-xs text-slate-500">
                      Contact: {ind.name} • {ind.email}
                    </p>
                  </div>
                  <Badge variant={ind.verified ? 'green' : 'amber'}>
                    {ind.verified ? 'Verified' : 'Pending'}
                  </Badge>
                </div>
                <p className="mt-2 text-sm text-slate-600">{ind.bio}</p>

                <div className="mt-4 flex gap-2 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => adminUpdateUser(ind.id, { verified: true })}
                    disabled={ind.verified}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-40"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Approve Verification
                  </button>
                  <button
                    type="button"
                    onClick={() => adminUpdateUser(ind.id, { verified: false })}
                    disabled={!ind.verified}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                  >
                    <XCircle className="h-3.5 w-3.5" />
                    Revoke
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* OPPORTUNITY MANAGEMENT */}
      {activeTab === 'opportunities' && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-navy-900">Opportunity Management</h2>
          <p className="mt-1 text-sm text-slate-500">
            Approve pending postings or remove expired/invalid opportunities.
          </p>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
                <tr>
                  <th className="py-3 pr-4">Title</th>
                  <th className="py-3 pr-4">Company</th>
                  <th className="py-3 pr-4">Type</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {opportunities.map((opp) => (
                  <tr key={opp.id}>
                    <td className="py-3.5 pr-4 font-semibold text-navy-900">{opp.title}</td>
                    <td className="py-3.5 pr-4 text-slate-600">{opp.company}</td>
                    <td className="py-3.5 pr-4 uppercase text-xs font-semibold text-slate-500">
                      {opp.type}
                    </td>
                    <td className="py-3.5 pr-4">
                      <Badge variant={opp.status === 'approved' ? 'green' : 'amber'}>
                        {opp.status}
                      </Badge>
                    </td>
                    <td className="py-3.5 text-right space-x-2">
                      {opp.status !== 'approved' && (
                        <button
                          type="button"
                          onClick={() => updateOpportunityStatus(opp.id, 'approved')}
                          className="rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800"
                        >
                          Approve
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => deleteOpportunity(opp.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove
                      </button>
                    </td>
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
