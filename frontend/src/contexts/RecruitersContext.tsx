import React, { createContext, useContext, useState, ReactNode } from 'react';
import { RECRUITER_ACCOUNTS } from './RoleContext';

export interface Recruiter {
  id: string;
  name: string;
  email: string;
  commissionPercent: number;
  commissionEarned: number;
}

const SEED_RECRUITERS: Recruiter[] = RECRUITER_ACCOUNTS.map((r, i) => ({
  ...r,
  commissionPercent: 20,
  commissionEarned: i === 0 ? 85000 : i === 1 ? 42000 : i === 2 ? 28000 : 15000,
}));

interface RecruitersContextType {
  recruiters: Recruiter[];
  getRecruiterById: (id: string) => Recruiter | undefined;
  updateRecruiterCommission: (id: string, percent: number) => void;
  updateCommissionEarned: (id: string, amount: number) => void;
}

const RecruitersContext = createContext<RecruitersContextType | undefined>(undefined);

export function RecruitersProvider({ children }: { children: ReactNode }) {
  const [recruiters, setRecruiters] = useState<Recruiter[]>(SEED_RECRUITERS);

  const getRecruiterById = (id: string) => recruiters.find(r => r.id === id);

  const updateRecruiterCommission = (id: string, percent: number) => {
    const clamped = Math.min(50, Math.max(20, percent));
    setRecruiters(prev => prev.map(r => r.id === id ? { ...r, commissionPercent: clamped } : r));
  };

  const updateCommissionEarned = (id: string, amount: number) => {
    setRecruiters(prev => prev.map(r => r.id === id ? { ...r, commissionEarned: r.commissionEarned + amount } : r));
  };

  return (
    <RecruitersContext.Provider value={{ recruiters, getRecruiterById, updateRecruiterCommission, updateCommissionEarned }}>
      {children}
    </RecruitersContext.Provider>
  );
}

export function useRecruiters() {
  const context = useContext(RecruitersContext);
  if (!context) throw new Error('useRecruiters must be used within RecruitersProvider');
  return context;
}
