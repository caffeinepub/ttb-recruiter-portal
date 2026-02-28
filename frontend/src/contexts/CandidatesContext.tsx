import React, { createContext, useContext, useState, ReactNode } from 'react';

export type CandidateStatus = 'Submitted' | 'Screening' | 'Interview' | 'Rejected' | 'Offer' | 'Closed';
export type CandidateSource = 'Manual' | 'Referral Link';

export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  resumeNotes: string;
  roleId: string;
  roleName: string;
  assignedRecruiterId: string;
  source: CandidateSource;
  status: CandidateStatus;
  submittedAt: string;
}

const SEED_CANDIDATES: Candidate[] = [
  {
    id: 'cand001',
    name: 'Arjun Kumar',
    email: 'arjun.kumar@email.com',
    phone: '9876543210',
    resumeNotes: 'Strong Node.js background, 6 years exp',
    roleId: 'role001',
    roleName: 'Senior Software Engineer',
    assignedRecruiterId: 'rec001',
    source: 'Manual',
    status: 'Interview',
    submittedAt: '2026-02-10',
  },
  {
    id: 'cand002',
    name: 'Sneha Reddy',
    email: 'sneha.reddy@email.com',
    phone: '9876543211',
    resumeNotes: 'PM with 5 years at Flipkart',
    roleId: 'role002',
    roleName: 'Product Manager',
    assignedRecruiterId: 'rec001',
    source: 'Referral Link',
    status: 'Offer',
    submittedAt: '2026-02-12',
  },
  {
    id: 'cand003',
    name: 'Karan Joshi',
    email: 'karan.joshi@email.com',
    phone: '9876543212',
    resumeNotes: 'UX designer with strong portfolio',
    roleId: 'role003',
    roleName: 'UX/UI Designer',
    assignedRecruiterId: 'rec002',
    source: 'Manual',
    status: 'Screening',
    submittedAt: '2026-02-14',
  },
  {
    id: 'cand004',
    name: 'Meera Nair',
    email: 'meera.nair@email.com',
    phone: '9876543213',
    resumeNotes: 'Data scientist with ML expertise',
    roleId: 'role004',
    roleName: 'Data Scientist',
    assignedRecruiterId: 'rec002',
    source: 'Referral Link',
    status: 'Closed',
    submittedAt: '2026-02-15',
  },
  {
    id: 'cand005',
    name: 'Rohit Verma',
    email: 'rohit.verma@email.com',
    phone: '9876543214',
    resumeNotes: 'DevOps with AWS certifications',
    roleId: 'role005',
    roleName: 'DevOps Engineer',
    assignedRecruiterId: 'rec003',
    source: 'Manual',
    status: 'Rejected',
    submittedAt: '2026-02-16',
  },
];

interface CandidatesContextType {
  candidates: Candidate[];
  addCandidate: (candidate: Omit<Candidate, 'id' | 'submittedAt'>) => void;
  updateCandidateStatus: (id: string, status: CandidateStatus) => void;
  getCandidatesByRecruiter: (recruiterId: string) => Candidate[];
}

const CandidatesContext = createContext<CandidatesContextType | undefined>(undefined);

export function CandidatesProvider({ children }: { children: ReactNode }) {
  const [candidates, setCandidates] = useState<Candidate[]>(SEED_CANDIDATES);

  const addCandidate = (candidate: Omit<Candidate, 'id' | 'submittedAt'>) => {
    const newCandidate: Candidate = {
      ...candidate,
      id: `cand${Date.now()}`,
      submittedAt: new Date().toISOString().split('T')[0],
    };
    setCandidates(prev => [newCandidate, ...prev]);
  };

  const updateCandidateStatus = (id: string, status: CandidateStatus) => {
    setCandidates(prev => prev.map(c => c.id === id ? { ...c, status } : c));
  };

  const getCandidatesByRecruiter = (recruiterId: string) => {
    return candidates.filter(c => c.assignedRecruiterId === recruiterId);
  };

  return (
    <CandidatesContext.Provider value={{ candidates, addCandidate, updateCandidateStatus, getCandidatesByRecruiter }}>
      {children}
    </CandidatesContext.Provider>
  );
}

export function useCandidates() {
  const context = useContext(CandidatesContext);
  if (!context) throw new Error('useCandidates must be used within CandidatesProvider');
  return context;
}
