import React, { useState } from 'react';
import SubmitCandidateModal from '../components/SubmitCandidateModal';
import Toast from '../components/Toast';
import { UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function SubmitCandidate() {
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  return (
    <div className="min-h-screen bg-gray-50">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div className="bg-navy-900 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl font-bold text-white mb-2">Submit Candidate</h1>
          <p className="text-navy-300">Manually submit a candidate for any active role</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-md mx-auto text-center">
          <div className="bg-white rounded-3xl shadow-card border border-navy-100 p-10">
            <div className="w-16 h-16 bg-teal-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <UserPlus className="w-8 h-8 text-teal-500" />
            </div>
            <h2 className="font-heading text-2xl font-bold text-navy-900 mb-3">Manual Submission</h2>
            <p className="text-navy-500 text-sm mb-8 leading-relaxed">
              Submit a candidate you've sourced directly. They'll be assigned to your account and tracked in your dashboard.
            </p>
            <Button
              onClick={() => setModalOpen(true)}
              className="w-full bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-xl font-semibold text-base"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Submit a Candidate
            </Button>
          </div>
        </div>
      </div>

      <SubmitCandidateModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={() => setToast({ message: 'Candidate submitted successfully! Check your dashboard.', type: 'success' })}
      />
    </div>
  );
}
