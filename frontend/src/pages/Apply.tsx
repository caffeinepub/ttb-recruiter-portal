import React, { useState } from 'react';
import { useRoles } from '../contexts/RolesContext';
import { useCandidates } from '../contexts/CandidatesContext';
import { useReferralTracking } from '../contexts/ReferralTrackingContext';
import { MapPin, Briefcase, DollarSign, Award, CheckCircle, Loader2, Building2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

export default function Apply() {
  // Parse query params manually to avoid TanStack Router strict typing issues
  const params = new URLSearchParams(window.location.search);
  const roleId = params.get('role') || '';
  const refId = params.get('ref') || '';

  const { getRoleById } = useRoles();
  const { addCandidate } = useCandidates();
  const { trackApplication } = useReferralTracking();

  const role = getRoleById(roleId);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', resumeNotes: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !role) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    addCandidate({
      name: form.name,
      email: form.email,
      phone: form.phone,
      resumeNotes: form.resumeNotes,
      roleId: role.id,
      roleName: role.title,
      assignedRecruiterId: refId || 'rec001',
      source: 'Referral Link',
      status: 'Submitted',
    });
    trackApplication(role.id, refId || 'rec001');
    setLoading(false);
    setSubmitted(true);
  };

  if (!role) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Briefcase className="w-12 h-12 text-navy-300 mx-auto mb-4" />
          <h2 className="font-heading text-2xl font-bold text-navy-900 mb-2">Role Not Found</h2>
          <p className="text-navy-500">This job posting may have been removed or the link is invalid.</p>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-modal p-10 max-w-md w-full text-center animate-scale-in">
          <div className="w-16 h-16 bg-teal-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-teal-500" />
          </div>
          <h2 className="font-heading text-2xl font-bold text-navy-900 mb-3">Application Submitted!</h2>
          <p className="text-navy-500 mb-2">Thank you, <strong>{form.name}</strong>!</p>
          <p className="text-navy-400 text-sm">
            Your application for <strong>{role.title}</strong> has been received. Our team will review it and get back to you soon.
          </p>
          <div className="mt-6 p-4 bg-teal-50 rounded-xl border border-teal-100">
            <p className="text-teal-700 text-sm font-medium">✓ Application tracked via referral link</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-navy-900 py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-teal-400 text-sm font-medium mb-2 uppercase tracking-wider">Job Application</p>
          <h1 className="font-heading text-3xl font-bold text-white mb-2">{role.title}</h1>
          <div className="flex items-center gap-2 text-navy-300">
            <Building2 className="w-4 h-4" />
            <span className="text-sm">{role.clientName}</span>
          </div>
          <div className="flex flex-wrap gap-4 mt-4">
            {[
              { icon: <MapPin className="w-3.5 h-3.5" />, text: role.location },
              { icon: <Briefcase className="w-3.5 h-3.5" />, text: role.experience },
              { icon: <DollarSign className="w-3.5 h-3.5" />, text: role.ctcRange },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-1.5 text-navy-300 text-sm">
                {item.icon}
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Job Details */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-card border border-navy-100 p-6">
              <h3 className="font-heading text-lg font-semibold text-navy-900 mb-3">About the Role</h3>
              <p className="text-navy-600 text-sm leading-relaxed">{role.fullDescription}</p>
            </div>
            <div className="bg-white rounded-2xl shadow-card border border-navy-100 p-6">
              <h3 className="font-heading text-lg font-semibold text-navy-900 mb-3">Required Skills</h3>
              <div className="flex flex-wrap gap-2">
                {role.requiredSkills.map(skill => (
                  <span key={skill} className="text-xs bg-teal-50 text-teal-700 border border-teal-100 px-2.5 py-1 rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-gold-50 rounded-2xl border border-gold-200 p-6">
              <div className="flex items-center gap-2 mb-2">
                <Award className="w-5 h-5 text-gold-600" />
                <h3 className="font-semibold text-navy-900">Interview Process</h3>
              </div>
              <p className="text-navy-600 text-sm leading-relaxed">{role.interviewProcess}</p>
            </div>
          </div>

          {/* Application Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-card border border-navy-100 p-6">
              <h3 className="font-heading text-xl font-bold text-navy-900 mb-6">Apply Now</h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <Label className="text-navy-700 font-medium">Full Name *</Label>
                  <Input
                    value={form.name}
                    onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                    placeholder="Your full name"
                    className="mt-1 border-navy-200 focus:border-teal-500"
                    required
                  />
                </div>
                <div>
                  <Label className="text-navy-700 font-medium">Email Address *</Label>
                  <Input
                    type="email"
                    value={form.email}
                    onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                    placeholder="your@email.com"
                    className="mt-1 border-navy-200 focus:border-teal-500"
                    required
                  />
                </div>
                <div>
                  <Label className="text-navy-700 font-medium">Phone Number</Label>
                  <Input
                    value={form.phone}
                    onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                    placeholder="10-digit mobile number"
                    className="mt-1 border-navy-200 focus:border-teal-500"
                  />
                </div>
                <div>
                  <Label className="text-navy-700 font-medium">Resume Link / Cover Note</Label>
                  <Textarea
                    value={form.resumeNotes}
                    onChange={e => setForm(p => ({ ...p, resumeNotes: e.target.value }))}
                    placeholder="Paste your resume link (Google Drive, LinkedIn, etc.) or write a brief note about yourself..."
                    className="mt-1 border-navy-200 focus:border-teal-500 resize-none"
                    rows={4}
                  />
                </div>
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-xl font-semibold text-base"
                >
                  {loading ? (
                    <><Loader2 className="w-4 h-4 animate-spin mr-2" />Submitting...</>
                  ) : (
                    'Submit Application'
                  )}
                </Button>
                <p className="text-center text-navy-400 text-xs">
                  By applying, you agree to our terms. Your application will be reviewed by our team.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
