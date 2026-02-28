import React from 'react';
import { useRouter } from '@tanstack/react-router';
import { Briefcase, Mail, Heart } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';

export default function Footer() {
  const router = useRouter();
  const whatsappMessage = encodeURIComponent('Hi TalentHubHire Team, I have a query regarding the recruiter portal.');
  const whatsappUrl = `https://wa.me/?text=${whatsappMessage}`;
  const appId = typeof window !== 'undefined' ? window.location.hostname : 'talenthubhire';

  const navigate = (path: string) => router.navigate({ to: path as '/' });

  return (
    <footer className="bg-navy-900 border-t border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 bg-teal-500 rounded-xl flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-heading text-white font-bold text-lg leading-none">TalentHubHire</span>
                <span className="block text-teal-400 text-xs font-medium tracking-wider">TTB</span>
              </div>
            </div>
            <p className="text-navy-300 text-sm leading-relaxed">
              Premium recruiter ecosystem with ATS, referral tracking, and commission management for community-based recruiter networks.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { to: '/', label: 'Home' },
                { to: '/roles', label: 'Open Roles' },
                { to: '/submit', label: 'Submit Candidate' },
              ].map(link => (
                <li key={link.to}>
                  <button
                    onClick={() => navigate(link.to)}
                    className="text-navy-300 hover:text-teal-400 text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact & Support</h4>
            <div className="space-y-3">
              <a
                href="mailto:talenthubhire.hr@gmail.com"
                className="flex items-center gap-3 text-navy-300 hover:text-teal-400 transition-colors group"
              >
                <div className="w-8 h-8 bg-white/5 group-hover:bg-teal-500/20 rounded-lg flex items-center justify-center transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-sm">talenthubhire.hr@gmail.com</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-navy-300 hover:text-green-400 transition-colors group"
              >
                <div className="w-8 h-8 bg-white/5 group-hover:bg-green-500/20 rounded-lg flex items-center justify-center transition-colors">
                  <SiWhatsapp className="w-4 h-4" />
                </div>
                <span className="text-sm">WhatsApp Support</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-navy-400 text-sm">
            © {new Date().getFullYear()} TalentHubHire. All rights reserved.
          </p>
          <p className="text-navy-400 text-sm flex items-center gap-1">
            Built with <Heart className="w-3 h-3 text-teal-400 fill-teal-400 mx-1" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(appId)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-400 hover:text-teal-300 transition-colors ml-1"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
