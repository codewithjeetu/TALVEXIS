import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Layers, Network, Target, Users } from 'lucide-react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import Badge from '../components/common/Badge';
import { TalvexisMark } from '../components/common/Logo';

const TEAM_MEMBERS = [
  {
    name: 'Jeetu Choudhary',
    role: 'Team THE VISIONARIES',
    focus: 'System Architecture, Full-Stack Portal & Skill Mapping Workflows',
  },
  {
    name: 'Aditya Choudhary',
    role: 'Team THE VISIONARIES',
    focus: 'Frontend Engineering, Role Dashboards & Analytics Experience',
  },
  {
    name: 'Divyansh',
    role: 'Team THE VISIONARIES',
    focus: 'UI/UX Systems, Opportunity Matching & Academic Workflows',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1">
        {/* Hero Header */}
        <section className="border-b border-slate-200 bg-gradient-to-b from-navy-900 to-navy-950 py-16 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-300">
                  Problem Statement ID: SIH26044
                </div>
                <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  TALVEXIS – Intelligent Academia–Industry Collaboration Platform
                </h1>
                <p className="mt-2 text-base font-semibold text-teal-300">
                  Turning Potential into Opportunity.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Built to solve <strong className="text-white">SIH26044</strong> —{' '}
                  <em>
                    Portal for Academia - Industry collaboration for Skill Mapping, Internships and
                    Placement
                  </em>
                  . TALVEXIS connects students, employers, faculty, and institutions in one unified
                  digital ecosystem.
                </p>
              </div>
              <div className="flex items-center gap-4 rounded-2xl border border-navy-700 bg-navy-800/70 p-5">
                <TalvexisMark className="h-14 w-14 shrink-0" light />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
                    Built By
                  </p>
                  <p className="text-lg font-extrabold text-white">THE VISIONARIES</p>
                  <p className="text-xs text-slate-300">Smart India Hackathon Initiative</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problem Statement & Solution Pillars */}
        <section className="py-14 bg-white border-b border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-teal-400">
                  <Target className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-base font-bold text-navy-900">Problem Statement (SIH26044)</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Portal for Academia - Industry collaboration for Skill Mapping, Internships and
                  Placement—eliminating fragmented communication between campuses and employers.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-teal-400">
                  <Network className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-base font-bold text-navy-900">Connected Ecosystem</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Five dedicated workspaces for Students, Industry Partners, Academicians,
                  Institutions, and Platform Admins with role-specific workflows.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-teal-400">
                  <Layers className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-base font-bold text-navy-900">Measurable Readiness</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Deterministic skill assessments, gap charts, portfolio verification, and live
                  application tracking convert academic effort into verified industry readiness.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team THE VISIONARIES */}
        <section className="py-14 bg-slate-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <Badge variant="teal">
                  <Users className="h-3.5 w-3.5" />
                  Team THE VISIONARIES
                </Badge>
                <h2 className="mt-2 text-2xl font-bold text-navy-900">
                  Meet the Builders Behind TALVEXIS
                </h2>
              </div>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-navy-800"
              >
                Explore TALVEXIS
                <ArrowRight className="h-4 w-4 text-teal-400" />
              </Link>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {TEAM_MEMBERS.map((member) => (
                <div
                  key={member.name}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-sm font-bold text-teal-400">
                      {member.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </span>
                    <Badge variant="navy">SIH26044</Badge>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-navy-900">{member.name}</h3>
                  <p className="text-xs font-semibold text-teal-700">{member.role}</p>
                  <p className="mt-2 text-sm text-slate-600">{member.focus}</p>
                  <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
                    TALVEXIS Core Contributor
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
