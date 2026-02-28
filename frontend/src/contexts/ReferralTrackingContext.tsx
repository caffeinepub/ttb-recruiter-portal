import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface ReferralStat {
  roleId: string;
  recruiterId: string;
  clicks: number;
  applications: number;
  conversions: number;
}

interface ReferralTrackingContextType {
  referralStats: ReferralStat[];
  trackClick: (roleId: string, recruiterId: string) => void;
  trackApplication: (roleId: string, recruiterId: string) => void;
  trackConversion: (roleId: string, recruiterId: string) => void;
  getStatsByRecruiter: (recruiterId: string) => ReferralStat[];
}

const ReferralTrackingContext = createContext<ReferralTrackingContextType | undefined>(undefined);

const SEED_STATS: ReferralStat[] = [
  { roleId: 'role001', recruiterId: 'rec001', clicks: 12, applications: 5, conversions: 1 },
  { roleId: 'role002', recruiterId: 'rec001', clicks: 8, applications: 3, conversions: 1 },
  { roleId: 'role003', recruiterId: 'rec002', clicks: 6, applications: 2, conversions: 0 },
  { roleId: 'role004', recruiterId: 'rec002', clicks: 10, applications: 4, conversions: 1 },
];

export function ReferralTrackingProvider({ children }: { children: ReactNode }) {
  const [referralStats, setReferralStats] = useState<ReferralStat[]>(SEED_STATS);

  const getOrCreate = (roleId: string, recruiterId: string, prev: ReferralStat[]): ReferralStat[] => {
    const exists = prev.find(s => s.roleId === roleId && s.recruiterId === recruiterId);
    if (!exists) {
      return [...prev, { roleId, recruiterId, clicks: 0, applications: 0, conversions: 0 }];
    }
    return prev;
  };

  const trackClick = (roleId: string, recruiterId: string) => {
    setReferralStats(prev => {
      const updated = getOrCreate(roleId, recruiterId, prev);
      return updated.map(s =>
        s.roleId === roleId && s.recruiterId === recruiterId
          ? { ...s, clicks: s.clicks + 1 }
          : s
      );
    });
  };

  const trackApplication = (roleId: string, recruiterId: string) => {
    setReferralStats(prev => {
      const updated = getOrCreate(roleId, recruiterId, prev);
      return updated.map(s =>
        s.roleId === roleId && s.recruiterId === recruiterId
          ? { ...s, applications: s.applications + 1 }
          : s
      );
    });
  };

  const trackConversion = (roleId: string, recruiterId: string) => {
    setReferralStats(prev => {
      const updated = getOrCreate(roleId, recruiterId, prev);
      return updated.map(s =>
        s.roleId === roleId && s.recruiterId === recruiterId
          ? { ...s, conversions: s.conversions + 1 }
          : s
      );
    });
  };

  const getStatsByRecruiter = (recruiterId: string) => {
    return referralStats.filter(s => s.recruiterId === recruiterId);
  };

  return (
    <ReferralTrackingContext.Provider value={{ referralStats, trackClick, trackApplication, trackConversion, getStatsByRecruiter }}>
      {children}
    </ReferralTrackingContext.Provider>
  );
}

export function useReferralTracking() {
  const context = useContext(ReferralTrackingContext);
  if (!context) throw new Error('useReferralTracking must be used within ReferralTrackingProvider');
  return context;
}
