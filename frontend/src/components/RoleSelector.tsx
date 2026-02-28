import React, { useState } from 'react';
import { useRole, RECRUITER_ACCOUNTS } from '../contexts/RoleContext';
import { Shield, Users, ChevronRight, Briefcase } from 'lucide-react';

export default function RoleSelector() {
  const { setRole } = useRole();
  const [step, setStep] = useState<'choose' | 'recruiter'>('choose');

  const handleAdminSelect = () => {
    setRole('Admin');
  };

  const handleRecruiterSelect = () => {
    setStep('recruiter');
  };

  const handleRecruiterLogin = (recruiterId: string) => {
    setRole('Recruiter', recruiterId);
  };

  return (
    <div className="min-h-screen bg-navy-900 flex items-center justify-center p-4">
      <div className="w-full max-w-lg animate-fade-in">
        {/* Logo & Brand */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-14 h-14 bg-teal-500 rounded-2xl flex items-center justify-center shadow-glow">
              <Briefcase className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="font-heading text-4xl font-bold text-white mb-2">TalentHubHire</h1>
          <p className="text-navy-200 text-sm tracking-widest uppercase font-medium">Premium Recruiter Network</p>
        </div>

        {step === 'choose' ? (
          <div className="space-y-4">
            <p className="text-center text-navy-300 mb-6 text-sm">Select your role to continue</p>

            {/* Admin Card */}
            <button
              onClick={handleAdminSelect}
              className="w-full group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-500/50 rounded-2xl p-6 text-left transition-all duration-200 hover:shadow-glow"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gold-400/20 rounded-xl flex items-center justify-center group-hover:bg-gold-400/30 transition-colors">
                    <Shield className="w-6 h-6 text-gold-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg">Admin</h3>
                    <p className="text-navy-300 text-sm">Full system access & management</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-navy-400 group-hover:text-teal-400 transition-colors" />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {['Manage Roles', 'View Analytics', 'Commission Control', 'Theme Settings'].map(f => (
                  <span key={f} className="text-xs bg-white/5 text-navy-300 px-2 py-1 rounded-full">{f}</span>
                ))}
              </div>
            </button>

            {/* Recruiter Card */}
            <button
              onClick={handleRecruiterSelect}
              className="w-full group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-500/50 rounded-2xl p-6 text-left transition-all duration-200 hover:shadow-glow"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-teal-500/20 rounded-xl flex items-center justify-center group-hover:bg-teal-500/30 transition-colors">
                    <Users className="w-6 h-6 text-teal-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg">Recruiter</h3>
                    <p className="text-navy-300 text-sm">Submit candidates & track performance</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-navy-400 group-hover:text-teal-400 transition-colors" />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {['View Roles', 'Submit Candidates', 'Referral Links', 'Commission Tracking'].map(f => (
                  <span key={f} className="text-xs bg-white/5 text-navy-300 px-2 py-1 rounded-full">{f}</span>
                ))}
              </div>
            </button>
          </div>
        ) : (
          <div className="animate-slide-up">
            <button
              onClick={() => setStep('choose')}
              className="flex items-center gap-2 text-navy-300 hover:text-white mb-6 text-sm transition-colors"
            >
              <ChevronRight className="w-4 h-4 rotate-180" />
              Back
            </button>
            <p className="text-center text-navy-300 mb-6 text-sm">Select your recruiter account</p>
            <div className="space-y-3">
              {RECRUITER_ACCOUNTS.map(recruiter => (
                <button
                  key={recruiter.id}
                  onClick={() => handleRecruiterLogin(recruiter.id)}
                  className="w-full group bg-white/5 hover:bg-teal-500/10 border border-white/10 hover:border-teal-500/50 rounded-xl p-4 text-left transition-all duration-200"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {recruiter.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-white font-medium">{recruiter.name}</p>
                        <p className="text-navy-400 text-xs">{recruiter.email}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-navy-400 group-hover:text-teal-400 transition-colors" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        <p className="text-center text-navy-500 text-xs mt-8">
          TalentHubHire © {new Date().getFullYear()} — Premium Recruiter Network
        </p>
      </div>
    </div>
  );
}
