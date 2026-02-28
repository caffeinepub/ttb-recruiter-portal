import React, { useState } from 'react';
import { useCandidates, CandidateStatus } from '../contexts/CandidatesContext';
import { useRecruiters } from '../contexts/RecruitersContext';
import { useRoles } from '../contexts/RolesContext';
import { useRole } from '../contexts/RoleContext';
import ThemeControlPanel from '../components/ThemeControlPanel';
import { Shield, Users, Briefcase, TrendingUp, CheckCircle, BarChart2, DollarSign, Link } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const CANDIDATE_STATUSES: CandidateStatus[] = ['Submitted', 'Screening', 'Interview', 'Rejected', 'Offer', 'Closed'];

const statusColors: Record<string, string> = {
  Submitted: 'bg-blue-100 text-blue-700',
  Screening: 'bg-yellow-100 text-yellow-700',
  Interview: 'bg-purple-100 text-purple-700',
  Rejected: 'bg-red-100 text-red-700',
  Offer: 'bg-teal-100 text-teal-700',
  Closed: 'bg-green-100 text-green-700',
};

export default function AdminDashboard() {
  const { candidates, updateCandidateStatus } = useCandidates();
  const { recruiters, updateRecruiterCommission } = useRecruiters();
  const { roles } = useRoles();
  const { activeRole } = useRole();
  const [activeTab, setActiveTab] = useState<'overview' | 'candidates' | 'recruiters' | 'theme'>('overview');

  if (activeRole !== 'Admin') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Shield className="w-12 h-12 text-navy-300 mx-auto mb-4" />
          <h2 className="font-heading text-2xl font-bold text-navy-900 mb-2">Access Denied</h2>
          <p className="text-navy-500">You need Admin access to view this page.</p>
        </div>
      </div>
    );
  }

  const totalSubmissions = candidates.length;
  const totalClosures = candidates.filter(c => c.status === 'Closed').length;
  const totalInterviews = candidates.filter(c => c.status === 'Interview').length;
  const totalOffers = candidates.filter(c => c.status === 'Offer').length;
  const activeRoles = roles.filter(r => r.status === 'Active').length;

  const getRecruiterStats = (recruiterId: string) => {
    const rc = candidates.filter(c => c.assignedRecruiterId === recruiterId);
    const manual = rc.filter(c => c.source === 'Manual').length;
    const referral = rc.filter(c => c.source === 'Referral Link').length;
    const interviews = rc.filter(c => c.status === 'Interview').length;
    const offers = rc.filter(c => c.status === 'Offer').length;
    const closures = rc.filter(c => c.status === 'Closed').length;
    const convRate = rc.length > 0 ? ((closures / rc.length) * 100).toFixed(1) : '0.0';
    return { manual, referral, interviews, offers, closures, convRate };
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'candidates', label: 'All Candidates' },
    { id: 'recruiters', label: 'Recruiter Performance' },
    { id: 'theme', label: 'Theme Control' },
  ] as const;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-navy-900 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-gold-400/20 rounded-lg flex items-center justify-center">
              <Shield className="w-4 h-4 text-gold-400" />
            </div>
            <span className="text-gold-400 text-sm font-medium">Admin</span>
          </div>
          <h1 className="font-heading text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
          <p className="text-navy-300">Platform-wide analytics, candidate management, and system controls.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {[
            { label: 'Total Recruiters', value: recruiters.length, icon: <Users className="w-5 h-5" />, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Active Roles', value: activeRoles, icon: <Briefcase className="w-5 h-5" />, color: 'text-teal-600', bg: 'bg-teal-50' },
            { label: 'Total Submissions', value: totalSubmissions, icon: <TrendingUp className="w-5 h-5" />, color: 'text-purple-600', bg: 'bg-purple-50' },
            { label: 'Total Closures', value: totalClosures, icon: <CheckCircle className="w-5 h-5" />, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'Active Interviews', value: totalInterviews, icon: <BarChart2 className="w-5 h-5" />, color: 'text-gold-600', bg: 'bg-gold-50' },
          ].map(stat => (
            <div key={stat.label} className="bg-white rounded-2xl shadow-card border border-navy-100 p-5 hover:shadow-card-hover transition-all duration-200">
              <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mb-3 ${stat.color}`}>
                {stat.icon}
              </div>
              <p className="text-2xl font-bold text-navy-900">{stat.value}</p>
              <p className="text-navy-500 text-xs mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-navy-100 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-all duration-200 ${
                activeTab === tab.id
                  ? 'border-teal-500 text-teal-600'
                  : 'border-transparent text-navy-500 hover:text-navy-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow-card border border-navy-100 p-6">
              <h3 className="font-heading text-lg font-bold text-navy-900 mb-4">Pipeline Summary</h3>
              <div className="space-y-3">
                {CANDIDATE_STATUSES.map(status => {
                  const count = candidates.filter(c => c.status === status).length;
                  const pct = totalSubmissions > 0 ? (count / totalSubmissions) * 100 : 0;
                  return (
                    <div key={status}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-navy-700 font-medium">{status}</span>
                        <span className="text-navy-500">{count}</span>
                      </div>
                      <div className="h-2 bg-navy-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-teal-500 rounded-full transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-card border border-navy-100 p-6">
              <h3 className="font-heading text-lg font-bold text-navy-900 mb-4">Role Status Overview</h3>
              <div className="space-y-3">
                {(['Active', 'Closed', 'On Hold'] as const).map(status => {
                  const count = roles.filter(r => r.status === status).length;
                  return (
                    <div key={status} className="flex items-center justify-between p-3 bg-navy-50 rounded-xl">
                      <span className="text-navy-700 font-medium text-sm">{status}</span>
                      <span className="text-navy-900 font-bold">{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* All Candidates Tab */}
        {activeTab === 'candidates' && (
          <div className="bg-white rounded-2xl shadow-card border border-navy-100 overflow-hidden">
            <div className="p-6 border-b border-navy-100">
              <h2 className="font-heading text-xl font-bold text-navy-900">All Candidates</h2>
              <p className="text-navy-500 text-sm mt-1">{totalSubmissions} total submissions across all recruiters</p>
            </div>
            {candidates.length === 0 ? (
              <div className="p-12 text-center">
                <Users className="w-10 h-10 text-navy-300 mx-auto mb-3" />
                <p className="text-navy-500">No candidates submitted yet.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-navy-50">
                    <tr>
                      {['Candidate', 'Role', 'Recruiter', 'Source', 'Status', 'Update Status'].map(h => (
                        <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-navy-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-navy-50">
                    {candidates.map(c => {
                      const recruiter = recruiters.find(r => r.id === c.assignedRecruiterId);
                      return (
                        <tr key={c.id} className="hover:bg-navy-50/50 transition-colors">
                          <td className="px-5 py-4">
                            <div>
                              <p className="font-medium text-navy-900 text-sm">{c.name}</p>
                              <p className="text-navy-400 text-xs">{c.email}</p>
                            </div>
                          </td>
                          <td className="px-5 py-4 text-navy-700 text-sm">{c.roleName}</td>
                          <td className="px-5 py-4 text-navy-700 text-sm">{recruiter?.name || c.assignedRecruiterId}</td>
                          <td className="px-5 py-4">
                            <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                              c.source === 'Manual' ? 'bg-navy-100 text-navy-700' : 'bg-teal-100 text-teal-700'
                            }`}>
                              {c.source}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[c.status]}`}>
                              {c.status}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            <Select
                              value={c.status}
                              onValueChange={val => updateCandidateStatus(c.id, val as CandidateStatus)}
                            >
                              <SelectTrigger className="w-36 h-8 text-xs border-navy-200">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {CANDIDATE_STATUSES.map(s => (
                                  <SelectItem key={s} value={s} className="text-xs">{s}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Recruiter Performance Tab */}
        {activeTab === 'recruiters' && (
          <div className="bg-white rounded-2xl shadow-card border border-navy-100 overflow-hidden">
            <div className="p-6 border-b border-navy-100">
              <h2 className="font-heading text-xl font-bold text-navy-900">Recruiter Performance</h2>
              <p className="text-navy-500 text-sm mt-1">Manage commission rates and view performance metrics</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-navy-50">
                  <tr>
                    {['Recruiter', 'Manual', 'Referral', 'Interviews', 'Offers', 'Closures', 'Conv %', 'Commission %', 'Earned'].map(h => (
                      <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-navy-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-50">
                  {recruiters.map(recruiter => {
                    const stats = getRecruiterStats(recruiter.id);
                    return (
                      <tr key={recruiter.id} className="hover:bg-navy-50/50 transition-colors">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                              {recruiter.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div>
                              <p className="font-medium text-navy-900 text-sm">{recruiter.name}</p>
                              <p className="text-navy-400 text-xs">{recruiter.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-navy-700 text-sm text-center">{stats.manual}</td>
                        <td className="px-5 py-4 text-navy-700 text-sm text-center">{stats.referral}</td>
                        <td className="px-5 py-4 text-navy-700 text-sm text-center">{stats.interviews}</td>
                        <td className="px-5 py-4 text-navy-700 text-sm text-center">{stats.offers}</td>
                        <td className="px-5 py-4 text-navy-700 text-sm text-center">{stats.closures}</td>
                        <td className="px-5 py-4">
                          <span className="text-xs font-medium text-teal-700 bg-teal-50 px-2 py-1 rounded-full">{stats.convRate}%</span>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <input
                              type="number"
                              min={20}
                              max={50}
                              value={recruiter.commissionPercent}
                              onChange={e => updateRecruiterCommission(recruiter.id, Number(e.target.value))}
                              className="w-16 border border-navy-200 rounded-lg px-2 py-1 text-sm text-navy-800 focus:outline-none focus:border-teal-500 text-center"
                            />
                            <span className="text-navy-500 text-sm">%</span>
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <span className="text-sm font-bold text-navy-900">
                            ₹{recruiter.commissionEarned.toLocaleString('en-IN')}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Theme Control Tab */}
        {activeTab === 'theme' && (
          <ThemeControlPanel />
        )}
      </div>
    </div>
  );
}
