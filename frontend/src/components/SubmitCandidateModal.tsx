import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useCandidates } from '../contexts/CandidatesContext';
import { useRoles } from '../contexts/RolesContext';
import { useRole } from '../contexts/RoleContext';
import { UserPlus, Loader2 } from 'lucide-react';

interface SubmitCandidateModalProps {
  open: boolean;
  onClose: () => void;
  prefilledRoleId?: string;
  onSuccess?: () => void;
}

export default function SubmitCandidateModal({ open, onClose, prefilledRoleId, onSuccess }: SubmitCandidateModalProps) {
  const { addCandidate } = useCandidates();
  const { roles } = useRoles();
  const { currentRecruiterId } = useRole();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    roleId: prefilledRoleId || '',
    resumeNotes: '',
  });

  const activeRoles = roles.filter(r => r.status === 'Active');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.roleId) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const selectedRole = roles.find(r => r.id === form.roleId);
    addCandidate({
      name: form.name,
      email: form.email,
      phone: form.phone,
      resumeNotes: form.resumeNotes,
      roleId: form.roleId,
      roleName: selectedRole?.title || '',
      assignedRecruiterId: currentRecruiterId || 'rec001',
      source: 'Manual',
      status: 'Submitted',
    });
    setLoading(false);
    setForm({ name: '', email: '', phone: '', roleId: prefilledRoleId || '', resumeNotes: '' });
    onSuccess?.();
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md bg-white border-0 shadow-modal">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-teal-500/10 rounded-xl flex items-center justify-center">
              <UserPlus className="w-5 h-5 text-teal-600" />
            </div>
            <DialogTitle className="font-heading text-xl text-navy-900">Submit Candidate</DialogTitle>
          </div>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label className="text-navy-700 text-sm font-medium">Candidate Name *</Label>
            <Input
              value={form.name}
              onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
              placeholder="Full name"
              className="mt-1 border-navy-200 focus:border-teal-500 focus:ring-teal-500/20"
              required
            />
          </div>
          <div>
            <Label className="text-navy-700 text-sm font-medium">Email *</Label>
            <Input
              type="email"
              value={form.email}
              onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
              placeholder="candidate@email.com"
              className="mt-1 border-navy-200 focus:border-teal-500"
              required
            />
          </div>
          <div>
            <Label className="text-navy-700 text-sm font-medium">Phone</Label>
            <Input
              value={form.phone}
              onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
              placeholder="10-digit mobile number"
              className="mt-1 border-navy-200 focus:border-teal-500"
            />
          </div>
          <div>
            <Label className="text-navy-700 text-sm font-medium">Role Applied For *</Label>
            <Select
              value={form.roleId}
              onValueChange={v => setForm(p => ({ ...p, roleId: v }))}
            >
              <SelectTrigger className="mt-1 border-navy-200">
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                {activeRoles.map(role => (
                  <SelectItem key={role.id} value={role.id}>{role.title}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-navy-700 text-sm font-medium">Resume Link / Notes</Label>
            <Textarea
              value={form.resumeNotes}
              onChange={e => setForm(p => ({ ...p, resumeNotes: e.target.value }))}
              placeholder="Paste resume link or add notes about the candidate..."
              className="mt-1 border-navy-200 focus:border-teal-500 resize-none"
              rows={3}
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1 border-navy-200">
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="flex-1 bg-teal-500 hover:bg-teal-600 text-white"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              {loading ? 'Submitting...' : 'Submit Candidate'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
