import React from 'react';
import { useRouter } from '@tanstack/react-router';
import { useRole } from '../contexts/RoleContext';
import { useRoles } from '../contexts/RolesContext';
import { useCandidates } from '../contexts/CandidatesContext';
import { useRecruiters } from '../contexts/RecruitersContext';
import { Briefcase, Users, TrendingUp, Award, ArrowRight, Zap, Shield } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const { activeRole } = useRole();
  const { roles } = useRoles();
  const { candidates } = useCandidates();
  const { recruiters } = useRecruiters();

  const activeRoles = roles.filter(r => r.status === 'Active').length;
  const totalSubmissions = candidates.length;
  const closures = candidates.filter(c => c.status === 'Closed').length;

  const navigate = (path: string) => router.navigate({ to: path as '/' });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-navy-900 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(/assets/generated/hero-banner.dim_1440x480.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/90 to-navy-800/70" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-6">
              <span className="bg-teal-500/20 text-teal-400 text-xs font-semibold px-3 py-1.5 rounded-full border border-teal-500/30 tracking-wider uppercase">
                Premium Recruiter Network
              </span>
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Hire Smarter with{' '}
              <span className="text-teal-400">TalentHub</span>
              <span className="text-gold-400">Hire</span>
            </h1>
            <p className="text-navy-200 text-lg leading-relaxed mb-8 max-w-2xl">
              A premium ATS + recruiter referral tracking platform. Submit candidates, share referral links, track commissions, and build your recruiter career — all in one place.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate('/roles')}
                className="flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 hover:shadow-glow"
              >
                View Open Roles
                <ArrowRight className="w-4 h-4" />
              </button>
              {activeRole === 'Admin' ? (
                <button
                  onClick={() => navigate('/admin/dashboard')}
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-6 py-3 rounded-xl font-semibold transition-all duration-200"
                >
                  Admin Dashboard
                </button>
              ) : (
                <button
                  onClick={() => navigate('/recruiter/dashboard')}
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-6 py-3 rounded-xl font-semibold transition-all duration-200"
                >
                  My Dashboard
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="relative border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {[
                { label: 'Active Roles', value: activeRoles, icon: <Briefcase className="w-5 h-5" /> },
                { label: 'Recruiters', value: recruiters.length, icon: <Users className="w-5 h-5" /> },
                { label: 'Submissions', value: totalSubmissions, icon: <TrendingUp className="w-5 h-5" /> },
                { label: 'Closures', value: closures, icon: <Award className="w-5 h-5" /> },
              ].map(stat => (
                <div key={stat.label} className="flex items-center gap-3">
                  <div className="text-teal-400">{stat.icon}</div>
                  <div>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <p className="text-navy-300 text-xs">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl font-bold text-navy-900 mb-4">Everything You Need to Succeed</h2>
          <p className="text-navy-500 max-w-xl mx-auto">
            A complete ecosystem for community-based recruiters to manage candidates, track referrals, and earn commissions.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: <Zap className="w-6 h-6 text-teal-500" />,
              title: 'Smart Referral Links',
              desc: "Generate unique referral URLs for each role. When candidates apply through your link, they're automatically assigned to you.",
              color: 'bg-teal-500/10',
            },
            {
              icon: <Award className="w-6 h-6 text-gold-500" />,
              title: 'Commission Tracking',
              desc: 'Transparent commission structure from 20% to 50%. Track your earnings in real-time as candidates progress through the pipeline.',
              color: 'bg-gold-400/10',
            },
            {
              icon: <Shield className="w-6 h-6 text-navy-600" />,
              title: 'Full ATS Pipeline',
              desc: 'Track every candidate from submission to closure. Admin updates status in real-time, keeping your dashboard always current.',
              color: 'bg-navy-100',
            },
          ].map(feature => (
            <div
              key={feature.title}
              className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-200 border border-navy-100"
            >
              <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-4`}>
                {feature.icon}
              </div>
              <h3 className="font-heading text-lg font-semibold text-navy-900 mb-2">{feature.title}</h3>
              <p className="text-navy-500 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-navy-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-navy-300 max-w-xl mx-auto">Simple, transparent, and rewarding for every recruiter in the network.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Browse Roles', desc: 'Explore all active job openings with full details and commission info.' },
              { step: '02', title: 'Share Referral Link', desc: "Copy your unique referral link and share it with potential candidates." },
              { step: '03', title: 'Track Progress', desc: 'Monitor candidate status from submission to offer in your dashboard.' },
              { step: '04', title: 'Earn Commission', desc: 'Get credited automatically when your candidate closes successfully.' },
            ].map(item => (
              <div key={item.step} className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-6 transition-all duration-200">
                <span className="text-4xl font-bold text-teal-500/30 font-heading">{item.step}</span>
                <h3 className="font-heading text-lg font-semibold text-white mt-2 mb-2">{item.title}</h3>
                <p className="text-navy-300 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-r from-teal-500 to-teal-600 rounded-3xl p-8 sm:p-12 text-center shadow-card-hover">
          <h2 className="font-heading text-3xl font-bold text-white mb-4">Ready to Start Placing Candidates?</h2>
          <p className="text-teal-100 mb-8 max-w-xl mx-auto">
            Browse open roles, generate your referral links, and start earning commissions today.
          </p>
          <button
            onClick={() => navigate('/roles')}
            className="inline-flex items-center gap-2 bg-white text-teal-600 hover:bg-teal-50 px-8 py-3 rounded-xl font-bold transition-all duration-200 shadow-lg"
          >
            Explore Open Roles
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
