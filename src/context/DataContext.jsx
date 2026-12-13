import React, { createContext, useContext, useState } from 'react';
import {
  INITIAL_OPPORTUNITIES,
  INITIAL_APPLICATIONS,
  INITIAL_TRAINING_PROGRAMS,
  INITIAL_RESEARCH_COLLABS,
  INITIAL_WORKSHOPS,
  FDP_PROGRAMS,
  FACULTY_INTERNSHIPS,
} from '../data/mockData';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [opportunities, setOpportunities] = useState(INITIAL_OPPORTUNITIES);
  const [applications, setApplications] = useState(INITIAL_APPLICATIONS);
  const [trainingPrograms, setTrainingPrograms] = useState(INITIAL_TRAINING_PROGRAMS);
  const [researchCollabs, setResearchCollabs] = useState(INITIAL_RESEARCH_COLLABS);
  const [workshops, setWorkshops] = useState(INITIAL_WORKSHOPS);
  const [fdpPrograms, setFdpPrograms] = useState(FDP_PROGRAMS);
  const [facultyInternships, setFacultyInternships] = useState(FACULTY_INTERNSHIPS);
  const [mentorshipRequests, setMentorshipRequests] = useState([
    {
      id: 'mnt-1',
      topic: 'Curriculum Alignment for Cloud Computing Lab',
      industryPartner: 'NexaCloud Systems',
      status: 'Matched',
    },
  ]);

  const addOpportunity = (opp) => {
    const newOpp = {
      id: `opp-${Date.now()}`,
      status: 'approved',
      postedAt: new Date().toISOString().slice(0, 10),
      matchScore: 82,
      workMode: opp.location?.toLowerCase().includes('remote') ? 'Remote' : 'Hybrid',
      eligibility: 'Open to eligible registered students',
      ...opp,
    };
    setOpportunities((prev) => [newOpp, ...prev]);
    return newOpp;
  };

  const updateOpportunityStatus = (id, status) => {
    setOpportunities((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  const deleteOpportunity = (id) => {
    setOpportunities((prev) => prev.filter((o) => o.id !== id));
  };

  const applyToOpportunity = ({ opportunityId, student, coverNote }) => {
    const alreadyApplied = applications.some(
      (a) => a.opportunityId === opportunityId && a.studentId === student.id
    );
    if (alreadyApplied) {
      return { ok: false, error: 'You have already applied to this opportunity.' };
    }
    const today = new Date().toISOString().slice(0, 10);
    const newApp = {
      id: `app-${Date.now()}`,
      opportunityId,
      studentId: student.id,
      studentName: student.name,
      studentEmail: student.email,
      studentSkills: (student.skills || []).map((s) => s.name),
      coverNote,
      status: 'Applied',
      appliedAt: today,
      statusUpdates: [
        { status: 'Applied', date: today, note: 'Application submitted via TALVEXIS Portal.' },
      ],
    };
    setApplications((prev) => [newApp, ...prev]);
    return { ok: true, application: newApp };
  };

  const updateApplicationStatus = (appId, status, note) => {
    const today = new Date().toISOString().slice(0, 10);
    setApplications((prev) =>
      prev.map((a) => {
        if (a.id !== appId) return a;
        const history = a.statusUpdates || [];
        return {
          ...a,
          status,
          statusUpdates: [
            ...history,
            {
              status,
              date: today,
              note: note || `Application status updated to ${status}.`,
            },
          ],
        };
      })
    );
  };

  const addTrainingProgram = (program) => {
    const newProgram = {
      id: `trn-${Date.now()}`,
      enrolled: 0,
      ...program,
    };
    setTrainingPrograms((prev) => [newProgram, ...prev]);
  };

  const addResearchCollab = (collab) => {
    setResearchCollabs((prev) => [
      { id: `res-${Date.now()}`, stage: 'Proposed', ...collab },
      ...prev,
    ]);
  };

  const addWorkshop = (workshop) => {
    setWorkshops((prev) => [
      { id: `wrk-${Date.now()}`, status: 'Requested', ...workshop },
      ...prev,
    ]);
  };

  const toggleFdpEnrollment = (fdpId) => {
    setFdpPrograms((prev) =>
      prev.map((f) => (f.id === fdpId ? { ...f, enrolled: !f.enrolled } : f))
    );
  };

  const applyFacultyInternship = (id) => {
    setFacultyInternships((prev) =>
      prev.map((fi) => (fi.id === id ? { ...fi, status: 'Applied' } : fi))
    );
  };

  const addMentorshipRequest = (req) => {
    setMentorshipRequests((prev) => [
      { id: `mnt-${Date.now()}`, status: 'Pending Match', ...req },
      ...prev,
    ]);
  };

  return (
    <DataContext.Provider
      value={{
        opportunities,
        applications,
        trainingPrograms,
        researchCollabs,
        workshops,
        fdpPrograms,
        facultyInternships,
        mentorshipRequests,
        addOpportunity,
        updateOpportunityStatus,
        deleteOpportunity,
        applyToOpportunity,
        updateApplicationStatus,
        addTrainingProgram,
        addResearchCollab,
        addWorkshop,
        toggleFdpEnrollment,
        applyFacultyInternship,
        addMentorshipRequest,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used inside DataProvider');
  return ctx;
}
