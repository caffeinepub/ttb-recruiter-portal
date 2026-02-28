import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'Admin' | 'Recruiter';

export interface RecruiterAccount {
  id: string;
  name: string;
  email: string;
}

export const RECRUITER_ACCOUNTS: RecruiterAccount[] = [
  { id: 'rec001', name: 'Priya Sharma', email: 'priya@talenthubhire.com' },
  { id: 'rec002', name: 'Rahul Mehta', email: 'rahul@talenthubhire.com' },
  { id: 'rec003', name: 'Ananya Patel', email: 'ananya@talenthubhire.com' },
  { id: 'rec004', name: 'Vikram Singh', email: 'vikram@talenthubhire.com' },
];

interface RoleContextType {
  activeRole: UserRole | null;
  currentRecruiterId: string | null;
  currentRecruiterName: string | null;
  setRole: (role: UserRole, recruiterId?: string) => void;
  logout: () => void;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export function RoleProvider({ children }: { children: ReactNode }) {
  const [activeRole, setActiveRole] = useState<UserRole | null>(null);
  const [currentRecruiterId, setCurrentRecruiterId] = useState<string | null>(null);
  const [currentRecruiterName, setCurrentRecruiterName] = useState<string | null>(null);

  const setRole = (role: UserRole, recruiterId?: string) => {
    setActiveRole(role);
    if (role === 'Recruiter' && recruiterId) {
      const recruiter = RECRUITER_ACCOUNTS.find(r => r.id === recruiterId);
      setCurrentRecruiterId(recruiterId);
      setCurrentRecruiterName(recruiter?.name || null);
    } else if (role === 'Admin') {
      setCurrentRecruiterId('admin');
      setCurrentRecruiterName('Admin');
    }
  };

  const logout = () => {
    setActiveRole(null);
    setCurrentRecruiterId(null);
    setCurrentRecruiterName(null);
  };

  return (
    <RoleContext.Provider value={{ activeRole, currentRecruiterId, currentRecruiterName, setRole, logout }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const context = useContext(RoleContext);
  if (!context) throw new Error('useRole must be used within RoleProvider');
  return context;
}
