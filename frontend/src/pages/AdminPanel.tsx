import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Save, X, ShieldCheck, ToggleLeft, ToggleRight } from 'lucide-react';
import { useRoles, Role } from '@/contexts/RolesContext';
import { useRole } from '@/contexts/RoleContext';
import { Link } from '@tanstack/react-router';

type RoleFormData = Omit<Role, 'id'>;

const emptyForm: RoleFormData = {
  title: '',
  clientName: '',
  experience: '',
  location: '',
  ctcRange: '',
  fullDescription: '',
  requiredSkills: [],
  noticePeriod: '',
  interviewProcess: '',
  commissionRange: '20% - 50%',
  status: 'Active',
  priority: 'Medium',
  postedDate: new Date().toISOString().split('T')[0],
};

export default function AdminPanel() {
  const { roles, addRole, updateRole, deleteRole, toggleRoleStatus } = useRoles();
  const { activeRole } = useRole();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<RoleFormData>(emptyForm);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [skillsInput, setSkillsInput] = useState('');

  if (activeRole !== 'Admin') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <ShieldCheck className="w-12 h-12 text-navy-300 mx-auto mb-4" />
          <h2 className="font-heading text-2xl font-bold text-navy-900 mb-2">Access Denied</h2>
          <p className="text-navy-500 mb-4">You need Admin access to view this page.</p>
          <Link to="/" className="text-teal-600 hover:underline">Go Home</Link>
        </div>
      </div>
    );
  }

  const openAddForm = () => {
    setForm(emptyForm);
    setSkillsInput('');
    setEditingId(null);
    setShowForm(true);
  };

  const openEditForm = (role: Role) => {
    setForm({
      title: role.title,
      clientName: role.clientName,
      experience: role.experience,
      location: role.location,
      ctcRange: role.ctcRange,
      fullDescription: role.fullDescription,
      requiredSkills: role.requiredSkills,
      noticePeriod: role.noticePeriod,
      interviewProcess: role.interviewProcess,
      commissionRange: role.commissionRange,
      status: role.status,
      priority: role.priority,
      postedDate: role.postedDate,
    });
    setSkillsInput(role.requiredSkills.join(', '));
    setEditingId(role.id);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
    setSkillsInput('');
  };

  const handleSave = () => {
    if (!form.title.trim() || !form.clientName.trim()) return;
    const parsedSkills = skillsInput.split(',').map(s => s.trim()).filter(Boolean);
    const finalForm = { ...form, requiredSkills: parsedSkills };
    if (editingId !== null) {
      updateRole(editingId, finalForm);
    } else {
      addRole(finalForm);
    }
    closeForm();
  };

  const handleDelete = (id: string) => {
    deleteRole(id);
    setDeleteConfirmId(null);
  };

  const inputClass = "w-full border border-navy-200 rounded-xl px-3 py-2.5 text-sm text-navy-800 bg-white focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all";
  const labelClass = "block text-sm font-medium text-navy-700 mb-1.5";

  const statusColors: Record<string, string> = {
    Active: 'bg-teal-100 text-teal-700',
    Closed: 'bg-red-100 text-red-700',
    'On Hold': 'bg-gold-100 text-gold-700',
  };

  const priorityColors: Record<string, string> = {
    High: 'bg-red-100 text-red-700',
    Medium: 'bg-gold-100 text-gold-700',
    Low: 'bg-teal-100 text-teal-700',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-navy-900 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-gold-400/20 rounded-lg flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-gold-400" />
            </div>
            <span className="text-gold-400 text-sm font-medium">Admin</span>
          </div>
          <h1 className="font-heading text-3xl font-bold text-white mb-2">Manage Roles</h1>
          <p className="text-navy-300">Add, edit, delete, and manage all job roles on the platform.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Add Role Button */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-heading text-xl font-bold text-navy-900">
            All Roles <span className="text-navy-400 font-normal text-base">({roles.length})</span>
          </h2>
          <button
            onClick={openAddForm}
            className="flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 shadow-sm"
          >
            <Plus className="w-4 h-4" />
            Add New Role
          </button>
        </div>

        {/* Add/Edit Form */}
        {showForm && (
          <div className="bg-white rounded-2xl shadow-card border border-navy-100 p-6 mb-8 animate-slide-up">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-heading text-lg font-bold text-navy-900">
                {editingId ? 'Edit Role' : 'Add New Role'}
              </h3>
              <button onClick={closeForm} className="text-navy-400 hover:text-navy-700 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className={labelClass}>Role Title *</label>
                <input
                  className={inputClass}
                  placeholder="e.g. Senior Software Engineer"
                  value={form.title}
                  onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                />
              </div>
              <div>
                <label className={labelClass}>Client Name *</label>
                <input
                  className={inputClass}
                  placeholder="e.g. TechCorp Solutions"
                  value={form.clientName}
                  onChange={e => setForm(f => ({ ...f, clientName: e.target.value }))}
                />
              </div>
              <div>
                <label className={labelClass}>Experience Required</label>
                <input
                  className={inputClass}
                  placeholder="e.g. 3-5 years"
                  value={form.experience}
                  onChange={e => setForm(f => ({ ...f, experience: e.target.value }))}
                />
              </div>
              <div>
                <label className={labelClass}>Location</label>
                <input
                  className={inputClass}
                  placeholder="e.g. Bangalore, Karnataka"
                  value={form.location}
                  onChange={e => setForm(f => ({ ...f, location: e.target.value }))}
                />
              </div>
              <div>
                <label className={labelClass}>CTC Range</label>
                <input
                  className={inputClass}
                  placeholder="e.g. ₹15L - ₹25L"
                  value={form.ctcRange}
                  onChange={e => setForm(f => ({ ...f, ctcRange: e.target.value }))}
                />
              </div>
              <div>
                <label className={labelClass}>Commission Range</label>
                <input
                  className={inputClass}
                  placeholder="e.g. 20% - 50%"
                  value={form.commissionRange}
                  onChange={e => setForm(f => ({ ...f, commissionRange: e.target.value }))}
                />
              </div>
              <div>
                <label className={labelClass}>Notice Period Preference</label>
                <input
                  className={inputClass}
                  placeholder="e.g. 30-60 days preferred"
                  value={form.noticePeriod}
                  onChange={e => setForm(f => ({ ...f, noticePeriod: e.target.value }))}
                />
              </div>
              <div>
                <label className={labelClass}>Status</label>
                <select
                  className={inputClass}
                  value={form.status}
                  onChange={e => setForm(f => ({ ...f, status: e.target.value as Role['status'] }))}
                >
                  <option value="Active">Active</option>
                  <option value="Closed">Closed</option>
                  <option value="On Hold">On Hold</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Priority</label>
                <select
                  className={inputClass}
                  value={form.priority}
                  onChange={e => setForm(f => ({ ...f, priority: e.target.value as Role['priority'] }))}
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Posted Date</label>
                <input
                  type="date"
                  className={inputClass}
                  value={form.postedDate}
                  onChange={e => setForm(f => ({ ...f, postedDate: e.target.value }))}
                />
              </div>
              <div className="md:col-span-2">
                <label className={labelClass}>Required Skills (comma-separated)</label>
                <input
                  className={inputClass}
                  placeholder="e.g. React, Node.js, TypeScript, AWS"
                  value={skillsInput}
                  onChange={e => setSkillsInput(e.target.value)}
                />
              </div>
              <div className="md:col-span-2">
                <label className={labelClass}>Full Job Description</label>
                <textarea
                  className={`${inputClass} resize-none`}
                  rows={4}
                  placeholder="Describe the role, responsibilities, and requirements..."
                  value={form.fullDescription}
                  onChange={e => setForm(f => ({ ...f, fullDescription: e.target.value }))}
                />
              </div>
              <div className="md:col-span-2">
                <label className={labelClass}>Interview Process</label>
                <textarea
                  className={`${inputClass} resize-none`}
                  rows={3}
                  placeholder="e.g. Round 1: Technical → Round 2: System Design → Round 3: HR"
                  value={form.interviewProcess}
                  onChange={e => setForm(f => ({ ...f, interviewProcess: e.target.value }))}
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6 pt-5 border-t border-navy-100">
              <button
                onClick={closeForm}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-navy-200 text-navy-700 hover:bg-navy-50 text-sm font-medium transition-all"
              >
                <X className="w-4 h-4" />
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-600 text-white text-sm font-semibold transition-all"
              >
                <Save className="w-4 h-4" />
                {editingId ? 'Save Changes' : 'Add Role'}
              </button>
            </div>
          </div>
        )}

        {/* Roles Table */}
        <div className="bg-white rounded-2xl shadow-card border border-navy-100 overflow-hidden">
          {roles.length === 0 ? (
            <div className="p-12 text-center">
              <ShieldCheck className="w-10 h-10 text-navy-300 mx-auto mb-3" />
              <p className="text-navy-500">No roles yet. Click "Add New Role" to get started.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-navy-50 border-b border-navy-100">
                  <tr>
                    {['Role', 'Client', 'Location', 'CTC', 'Status', 'Priority', 'Actions'].map(h => (
                      <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-navy-500 uppercase tracking-wider whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-50">
                  {roles.map(role => (
                    <tr key={role.id} className="hover:bg-navy-50/50 transition-colors">
                      <td className="px-5 py-4">
                        <div>
                          <p className="font-semibold text-navy-900 text-sm">{role.title}</p>
                          <p className="text-navy-400 text-xs mt-0.5">{role.experience}</p>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-navy-700 text-sm whitespace-nowrap">{role.clientName}</td>
                      <td className="px-5 py-4 text-navy-600 text-sm whitespace-nowrap">{role.location}</td>
                      <td className="px-5 py-4 text-navy-800 text-sm font-medium whitespace-nowrap">{role.ctcRange}</td>
                      <td className="px-5 py-4">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColors[role.status]}`}>
                          {role.status}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${priorityColors[role.priority]}`}>
                          {role.priority}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          {/* Toggle Status */}
                          <button
                            onClick={() => toggleRoleStatus(role.id)}
                            title={`Toggle to ${role.status === 'Active' ? 'Closed' : 'Active'}`}
                            className="p-1.5 rounded-lg hover:bg-navy-100 text-navy-500 hover:text-navy-800 transition-all"
                          >
                            {role.status === 'Active' ? (
                              <ToggleRight className="w-5 h-5 text-teal-500" />
                            ) : (
                              <ToggleLeft className="w-5 h-5 text-navy-400" />
                            )}
                          </button>
                          {/* Edit */}
                          <button
                            onClick={() => openEditForm(role)}
                            className="p-1.5 rounded-lg hover:bg-blue-50 text-navy-400 hover:text-blue-600 transition-all"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          {/* Delete */}
                          {deleteConfirmId === role.id ? (
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => handleDelete(role.id)}
                                className="text-xs bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded-lg transition-all"
                              >
                                Confirm
                              </button>
                              <button
                                onClick={() => setDeleteConfirmId(null)}
                                className="text-xs bg-navy-100 hover:bg-navy-200 text-navy-700 px-2 py-1 rounded-lg transition-all"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setDeleteConfirmId(role.id)}
                              className="p-1.5 rounded-lg hover:bg-red-50 text-navy-400 hover:text-red-600 transition-all"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
