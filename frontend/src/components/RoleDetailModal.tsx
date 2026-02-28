import React from 'react';
import { Role } from '../contexts/RolesContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { MapPin, Briefcase, DollarSign, Clock, Users, Award, CheckCircle, Building2, X } from 'lucide-react';

interface RoleDetailModalProps {
  role: Role | null;
  open: boolean;
  onClose: () => void;
}

const statusColors: Record<string, string> = {
  Active: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
  Closed: 'bg-red-500/20 text-red-400 border-red-500/30',
  'On Hold': 'bg-gold-400/20 text-gold-400 border-gold-400/30',
};

const priorityColors: Record<string, string> = {
  High: 'bg-red-500/20 text-red-400',
  Medium: 'bg-gold-400/20 text-gold-400',
  Low: 'bg-teal-500/20 text-teal-400',
};

export default function RoleDetailModal({ role, open, onClose }: RoleDetailModalProps) {
  if (!role) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white border-0 shadow-modal p-0">
        {/* Header */}
        <div className="bg-navy-900 p-6 rounded-t-xl">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className={`text-xs px-2 py-1 rounded-full border font-medium ${statusColors[role.status]}`}>
                  {role.status}
                </span>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${priorityColors[role.priority]}`}>
                  {role.priority} Priority
                </span>
              </div>
              <h2 className="font-heading text-2xl font-bold text-white">{role.title}</h2>
              <div className="flex items-center gap-2 mt-2 text-navy-300">
                <Building2 className="w-4 h-4" />
                <span className="text-sm">{role.clientName}</span>
                <span className="text-navy-500">•</span>
                <span className="text-xs text-navy-400">Internal</span>
              </div>
            </div>
          </div>

          {/* Quick Info */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
            {[
              { icon: <MapPin className="w-3.5 h-3.5" />, label: role.location },
              { icon: <Briefcase className="w-3.5 h-3.5" />, label: role.experience },
              { icon: <DollarSign className="w-3.5 h-3.5" />, label: role.ctcRange },
              { icon: <Clock className="w-3.5 h-3.5" />, label: role.noticePeriod },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-1.5 text-navy-300 text-xs">
                {item.icon}
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Job Description */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-navy-900 mb-3">Job Description</h3>
            <p className="text-navy-600 text-sm leading-relaxed">{role.fullDescription}</p>
          </div>

          {/* Required Skills */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-navy-900 mb-3">Required Skills</h3>
            <div className="flex flex-wrap gap-2">
              {role.requiredSkills.map(skill => (
                <span key={skill} className="bg-teal-500/10 text-teal-700 border border-teal-500/20 text-xs px-3 py-1.5 rounded-full font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Interview Process */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-navy-900 mb-3">Interview Process</h3>
            <p className="text-navy-600 text-sm leading-relaxed bg-navy-50 rounded-xl p-4 border border-navy-100">
              {role.interviewProcess}
            </p>
          </div>

          {/* Commission */}
          <div className="bg-gold-50 border border-gold-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Award className="w-5 h-5 text-gold-600" />
              <h3 className="font-semibold text-navy-900">Commission Range</h3>
            </div>
            <p className="text-2xl font-bold text-gold-600">{role.commissionRange}</p>
            <p className="text-navy-500 text-xs mt-1">of candidate's annual CTC upon successful closure</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
