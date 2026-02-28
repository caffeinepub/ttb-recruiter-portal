import React from 'react';
import { useRole } from '../contexts/RoleContext';
import { useCandidates } from '../contexts/CandidatesContext';
import { useRecruiters } from '../contexts/RecruitersContext';
import { useReferralTracking } from '../contexts/ReferralTrackingContext';
import { useRoles } from '../contexts/RolesContext';
import { TrendingUp, Users, Award, CheckCircle, BarChart2, Link2, DollarSign, Target } from 'lucide-react';

const statusColors: Record<string, string> = {
  Submitted: 'bg-blue-100 text-blue-700',
  Screening: 'bg-gold-100 text-gold-700',
  Interview: 'bg-purple-100 text-purple-700',
  Rejected: 'bg-red-100 text-red-700',
  Offer: 'bg-teal-100 text-teal-700',
  Closed: 'bg-green-100 text-green-700',
};

export default function RecruiterDashboard() {
  const { currentRecruiterId, currentRecruiterName } = useRole();
  const { getCandidatesByRecruiter } = useCandidates();
  const { getRecruiterById } = useRecruiters();
  const { getStatsByRecruiter } = useReferralTracking();
  const { getRoleById } = useRoles();

  const myCandidates = getCandidatesByRecruiter(currentRecruiterId || '');
  const recruiter = getRecruiterById(currentRecruiterId || '');
  const referralStats = getStatsByRecruiter(currentRecruiterId || '');

  const totalSubmissions = myCandidates.length;
  const interviews = myCandidates.filter(c => c.status === 'Interview').length;
  const offers = myCandidates.filter(c => c.status === 'Offer').length;
  const closures = myCandidates.filter(c => c.status === 'Closed').length;
  const conversionRate = totalSubmissions > 0 ? ((closures / totalSubmissions) * 100).toFixed(1) : '0.0';
  const commissionPercent = recruiter?.commissionPercent || 20;
  const commissionEarned = recruiter?.commissionEarned || 0;

  const totalReferralClicks = referralStats.reduce((s, r) => s + r.clicks, 0);
  const totalReferralApps = referralStats.reduce((s, r) => s + r.applications, 0);
  const totalReferralConversions = referralStats.reduce((s, r) => s + r.conversions, 0);

  const stats = [
    { label: 'Total Submissions', value: totalSubmissions, icon: <Users className="w-5 h-5" />, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Interviews', value: interviews, icon: <BarChart2 className="w-5 h-5" />, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Offers', value: offers, icon: <TrendingUp className="w-5 h-5" />, color: 'text-teal-600', bg: 'bg-teal-50' },
    { label: 'Closures', value: closures, icon: <CheckCircle className="w-5 h-5" />, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Conversion Rate', value: `${conversionRate}%`, icon: <Target className="w-5 h-5" />, color: 'text-gold-600', bg: 'bg-gold-50' },
    { label: 'Commission %', value: `${commissionPercent}%`, icon: <Award className="w-5 h-5" />, color: 'text-gold-600', bg: 'bg-gold-50' },
    { label: 'Commission Earned', value: `₹${commissionEarned.toLocaleString('en-IN')}`, icon: <DollarSign className="w-5 h-5" />, color: 'text-green-600', bg: 'bg-green-50' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-navy-900 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-teal-500 rounded-2xl flex items-center justify-center text-white font-bold text-lg">
              {currentRecruiterName?.split(' ').map(n => n[0]).join('') || 'R'}
            </div>
            <div>
              <h1 className="font-heading text-3xl font-bold text-white">{currentRecruiterName}'s Dashboard</h1>
              <p className="text-navy-300 text-sm">Track your submissions, referrals, and commissions</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {stats.map(stat => (
            <div key={stat.label} className="bg-white rounded-2xl shadow-card border border-navy-100 p-5 hover:shadow-card-hover transition-all duration-200">
              <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mb-3 ${stat.color}`}>
                {stat.icon}
              </div>
              <p className="text-2xl font-bold text-navy-900">{stat.value}</p>
              <p className="text-navy-500 text-xs mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Candidate Submissions Table */}
        <div className="bg-white rounded-2xl shadow-card border border-navy-100 overflow-hidden">
          <div className="p-6 border-b border-navy-100">
            <h2 className="font-heading text-xl font-bold text-navy-900">My Candidate Submissions</h2>
            <p className="text-navy-500 text-sm mt-1">{totalSubmissions} total submissions</p>
          </div>
          {myCandidates.length === 0 ? (
            <div className="p-12 text-center">
              <Users className="w-10 h-10 text-navy-300 mx-auto mb-3" />
              <p className="text-navy-500">No candidates submitted yet. Start by browsing open roles!</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-navy-50">
                  <tr>
                    {['Candidate', 'Role', 'Source', 'Status', 'Submitted'].map(h => (
                      <th key={h} className="text-left px-6 py-3 text-xs font-semibold text-navy-500 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-50">
                  {myCandidates.map(c => (
                    <tr key={c.id} className="hover:bg-navy-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-navy-900 text-sm">{c.name}</p>
                          <p className="text-navy-400 text-xs">{c.email}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-navy-700 text-sm">{c.roleName}</td>
                      <td className="px-6 py-4">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                          c.source === 'Manual' ? 'bg-navy-100 text-navy-700' : 'bg-teal-100 text-teal-700'
                        }`}>
                          {c.source}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[c.status]}`}>
                          {c.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-navy-500 text-xs">{c.submittedAt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Referral Link Performance */}
        <div className="bg-white rounded-2xl shadow-card border border-navy-100 overflow-hidden">
          <div className="p-6 border-b border-navy-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-teal-500/10 rounded-xl flex items-center justify-center">
                <Link2 className="w-5 h-5 text-teal-600" />
              </div>
              <div>
                <h2 className="font-heading text-xl font-bold text-navy-900">Referral Link Performance</h2>
                <p className="text-navy-500 text-sm">Track how your referral links are performing</p>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="grid grid-cols-3 divide-x divide-navy-100 border-b border-navy-100">
            {[
              { label: 'Total Clicks', value: totalReferralClicks },
              { label: 'Applications', value: totalReferralApps },
              { label: 'Conversions', value: totalReferralConversions },
            ].map(s => (
              <div key={s.label} className="p-5 text-center">
                <p className="text-2xl font-bold text-navy-900">{s.value}</p>
                <p className="text-navy-500 text-xs mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          {referralStats.length === 0 ? (
            <div className="p-8 text-center">
              <Link2 className="w-8 h-8 text-navy-300 mx-auto mb-2" />
              <p className="text-navy-500 text-sm">No referral data yet. Copy referral links from Open Roles to start tracking.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-navy-50">
                  <tr>
                    {['Role', 'Clicks', 'Applications', 'Conversions', 'Conv. Rate'].map(h => (
                      <th key={h} className="text-left px-6 py-3 text-xs font-semibold text-navy-500 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-50">
                  {referralStats.map(stat => {
                    const role = getRoleById(stat.roleId);
                    const convRate = stat.clicks > 0 ? ((stat.conversions / stat.clicks) * 100).toFixed(1) : '0.0';
                    return (
                      <tr key={`${stat.roleId}-${stat.recruiterId}`} className="hover:bg-navy-50/50 transition-colors">
                        <td className="px-6 py-4 text-navy-800 text-sm font-medium">{role?.title || stat.roleId}</td>
                        <td className="px-6 py-4 text-navy-700 text-sm">{stat.clicks}</td>
                        <td className="px-6 py-4 text-navy-700 text-sm">{stat.applications}</td>
                        <td className="px-6 py-4 text-navy-700 text-sm">{stat.conversions}</td>
                        <td className="px-6 py-4">
                          <span className="text-xs font-medium text-teal-700 bg-teal-50 px-2 py-1 rounded-full">{convRate}%</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
