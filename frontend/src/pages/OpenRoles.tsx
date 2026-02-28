import React, { useState } from 'react';
import { useRoles } from '../contexts/RolesContext';
import { useRole } from '../contexts/RoleContext';
import { useReferralTracking } from '../contexts/ReferralTrackingContext';
import RoleDetailModal from '../components/RoleDetailModal';
import SubmitCandidateModal from '../components/SubmitCandidateModal';
import Toast from '../components/Toast';
import { Role } from '../contexts/RolesContext';
import { MapPin, Briefcase, DollarSign, Eye, UserPlus, Link2, Search, Filter, CheckCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const statusStyles: Record<string, string> = {
  Active: 'bg-teal-500/10 text-teal-700 border-teal-500/20',
  Closed: 'bg-red-500/10 text-red-700 border-red-500/20',
  'On Hold': 'bg-gold-400/10 text-gold-700 border-gold-400/20',
};

const priorityDot: Record<string, string> = {
  High: 'bg-red-500',
  Medium: 'bg-gold-400',
  Low: 'bg-teal-500',
};

export default function OpenRoles() {
  const { roles } = useRoles();
  const { currentRecruiterId } = useRole();
  const { trackClick } = useReferralTracking();
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [submitOpen, setSubmitOpen] = useState(false);
  const [submitRoleId, setSubmitRoleId] = useState<string>('');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  const filtered = roles.filter(r => {
    const matchSearch = r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.location.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || r.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleCopyReferral = (role: Role) => {
    const recruiterId = currentRecruiterId || 'guest';
    const url = `${window.location.origin}/apply?role=${role.id}&ref=${recruiterId}`;
    navigator.clipboard.writeText(url).then(() => {
      trackClick(role.id, recruiterId);
      setToast({ message: `Referral link copied! Share it to track applications.`, type: 'success' });
    }).catch(() => {
      setToast({ message: 'Failed to copy link. Please try again.', type: 'error' });
    });
  };

  const handleViewDetails = (role: Role) => {
    setSelectedRole(role);
    setDetailOpen(true);
  };

  const handleSubmitCandidate = (roleId: string) => {
    setSubmitRoleId(roleId);
    setSubmitOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}

      {/* Header */}
      <div className="bg-navy-900 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl font-bold text-white mb-2">Open Roles</h1>
          <p className="text-navy-300">Browse active positions and start placing candidates</p>
          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400" />
              <input
                type="text"
                placeholder="Search by title or location..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-navy-400 text-sm focus:outline-none focus:border-teal-500 transition-colors"
              />
            </div>
            <div className="flex gap-2">
              {['All', 'Active', 'Closed', 'On Hold'].map(s => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    statusFilter === s
                      ? 'bg-teal-500 text-white'
                      : 'bg-white/10 text-navy-300 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Roles Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <Briefcase className="w-12 h-12 text-navy-300 mx-auto mb-4" />
            <p className="text-navy-500 font-medium">No roles found matching your criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(role => (
              <div
                key={role.id}
                className="bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-200 border border-navy-100 overflow-hidden group"
              >
                {/* Card Header */}
                <div className="p-5 pb-4">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${priorityDot[role.priority]}`} />
                      <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${statusStyles[role.status]}`}>
                        {role.status}
                      </span>
                    </div>
                    <span className="text-xs text-navy-400 bg-navy-50 px-2 py-1 rounded-lg">{role.priority} Priority</span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-navy-900 mb-1 group-hover:text-teal-600 transition-colors">
                    {role.title}
                  </h3>
                  <p className="text-navy-500 text-xs mb-4">{role.clientName}</p>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-navy-600 text-sm">
                      <MapPin className="w-3.5 h-3.5 text-navy-400 flex-shrink-0" />
                      <span>{role.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-navy-600 text-sm">
                      <Briefcase className="w-3.5 h-3.5 text-navy-400 flex-shrink-0" />
                      <span>{role.experience}</span>
                    </div>
                    <div className="flex items-center gap-2 text-navy-600 text-sm">
                      <DollarSign className="w-3.5 h-3.5 text-navy-400 flex-shrink-0" />
                      <span className="font-semibold text-navy-800">{role.ctcRange}</span>
                    </div>
                  </div>

                  {/* Skills Preview */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {role.requiredSkills.slice(0, 3).map(skill => (
                      <span key={skill} className="text-xs bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full border border-teal-100">
                        {skill}
                      </span>
                    ))}
                    {role.requiredSkills.length > 3 && (
                      <span className="text-xs text-navy-400 px-2 py-0.5">+{role.requiredSkills.length - 3} more</span>
                    )}
                  </div>
                </div>

                {/* Commission Badge */}
                <div className="px-5 py-2 bg-gold-50 border-t border-gold-100">
                  <p className="text-xs text-gold-700 font-medium">
                    💰 Commission: {role.commissionRange}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="p-4 pt-3 grid grid-cols-3 gap-2 border-t border-navy-100">
                  <button
                    onClick={() => handleViewDetails(role)}
                    className="flex flex-col items-center gap-1 py-2 px-1 rounded-xl bg-navy-50 hover:bg-navy-100 text-navy-700 transition-all duration-200 text-xs font-medium"
                  >
                    <Eye className="w-4 h-4" />
                    Details
                  </button>
                  <button
                    onClick={() => handleSubmitCandidate(role.id)}
                    className="flex flex-col items-center gap-1 py-2 px-1 rounded-xl bg-teal-500 hover:bg-teal-600 text-white transition-all duration-200 text-xs font-medium"
                  >
                    <UserPlus className="w-4 h-4" />
                    Submit
                  </button>
                  <button
                    onClick={() => handleCopyReferral(role)}
                    className="flex flex-col items-center gap-1 py-2 px-1 rounded-xl bg-gold-400/10 hover:bg-gold-400/20 text-gold-700 transition-all duration-200 text-xs font-medium"
                  >
                    <Link2 className="w-4 h-4" />
                    Referral
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <RoleDetailModal role={selectedRole} open={detailOpen} onClose={() => setDetailOpen(false)} />
      <SubmitCandidateModal
        open={submitOpen}
        onClose={() => setSubmitOpen(false)}
        prefilledRoleId={submitRoleId}
        onSuccess={() => setToast({ message: 'Candidate submitted successfully!', type: 'success' })}
      />
    </div>
  );
}
