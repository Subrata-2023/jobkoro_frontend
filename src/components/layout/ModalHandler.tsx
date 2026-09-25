import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useData } from '../../context/DataContext';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { FileText, Trash2, AlertTriangle } from 'lucide-react';

export const ModalHandler: React.FC = () => {
  const { selectedModalItem, setSelectedModalItem, modalType, setModalType, navigation } = useApp();
  const {
    addUser,
    updateUser,
    deleteUser,
    toggleUserBlockStatus,
    addCompany,
    updateCompany,
    verifyCompanyDocs,
    addJob,
    updateJob,
    approveJob,
    addMasterItem,
    updateMasterItem,
    deleteMasterItem,
  } = useData();

  // Local form state
  const [formData, setFormData] = useState<any>({});
  const [reason, setReason] = useState<string>('');
  const [step, setStep] = useState<number>(1);

  const handleClose = () => {
    setModalType(null);
    setSelectedModalItem(null);
    setFormData({});
    setReason('');
    setStep(1);
  };

  if (!modalType) return null;

  return (
    <>
      {/* ----------------- USER MODALS ----------------- */}
      {modalType === 'view_user' && selectedModalItem && (
        <Modal isOpen={true} onClose={handleClose} title="User Profile Details" subtitle={`ID: ${selectedModalItem.id}`}>
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-950 border border-slate-800">
            <img src={selectedModalItem.avatar} alt={selectedModalItem.name} className="w-16 h-16 rounded-2xl object-cover ring-2 ring-indigo-500/30" />
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                {selectedModalItem.name}
                <Badge variant="indigo">{selectedModalItem.role}</Badge>
              </h3>
              <p className="text-xs text-slate-400">{selectedModalItem.email} • {selectedModalItem.phone}</p>
              <p className="text-xs text-slate-400 mt-1">Location: {selectedModalItem.location}</p>
            </div>
          </div>

          {selectedModalItem.skills && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-300">Verified Skills</h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedModalItem.skills.map((skill: string, i: number) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-400 font-semibold text-xs border border-indigo-500/20">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-end gap-2 pt-4 border-t border-slate-800">
            <button
              onClick={() => {
                setModalType('edit_user');
                setFormData(selectedModalItem);
              }}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs"
            >
              Edit User Profile
            </button>
            <button
              onClick={() => {
                deleteUser(selectedModalItem.id);
                handleClose();
              }}
              className="px-4 py-2 rounded-xl bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 font-bold text-xs border border-rose-500/30 flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" /> Delete User
            </button>
          </div>
        </Modal>
      )}

      {(modalType === 'add_user' || modalType === 'edit_user') && (
        <Modal
          isOpen={true}
          onClose={handleClose}
          title={
            modalType === 'add_user'
              ? `Add New Platform User (${step === 1 ? 'Step 1: Account Info' : `Step 2: ${formData.role || 'Job Seeker'} Details`})`
              : 'Edit User Profile'
          }
        >
          {/* Step Progress Indicator Bar */}
          <div className="flex items-center gap-2 mb-4 p-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-semibold text-slate-300">
            <div className={`flex-1 text-center py-1.5 rounded-lg ${step === 1 ? 'bg-indigo-600 text-white font-bold' : 'bg-slate-900 text-slate-400'}`}>
              1. Basic Credentials
            </div>
            <div className={`flex-1 text-center py-1.5 rounded-lg ${step === 2 ? 'bg-indigo-600 text-white font-bold' : 'bg-slate-900 text-slate-400'}`}>
              2. {formData.role || selectedModalItem?.role || 'Job Seeker'} Details
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (step === 1 && modalType === 'add_user') {
                setStep(2);
                return;
              }

              const selectedRole = formData.role || selectedModalItem?.role || 'Job Seeker';
              const userRoleType =
                selectedRole === 'Employer'
                  ? 'employer'
                  : selectedRole === 'Vendor'
                  ? 'vendor'
                  : selectedRole === 'Recruiter'
                  ? 'recruiter'
                  : 'job_seeker';

              if (modalType === 'add_user') {
                const newPayload: any = {
                  name: formData.name || 'New Candidate',
                  email: formData.email || 'candidate@example.com',
                  role: selectedRole,
                  type: userRoleType,
                  status: 'Active',
                  verified: true,
                  phone: formData.phone || '+91 98000 00000',
                  location: formData.location || 'Kolkata, WB',
                  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
                };

                if (selectedRole === 'Vendor') {
                  newPayload.vendorUserId = formData.vendorUserId || `VEND-${Date.now().toString().slice(-4)}`;
                }

                if (selectedRole === 'Job Seeker' || selectedRole === 'Vendor') {
                  newPayload.headline = formData.headline || (selectedRole === 'Vendor' ? 'Certified Staffing Vendor' : 'Full Stack Candidate');
                  newPayload.bio = formData.bio || '';
                  if (formData.skills) {
                    newPayload.skills = typeof formData.skills === 'string' ? formData.skills.split(',').map((s: string) => s.trim()) : formData.skills;
                  }
                  if (formData.degree || formData.institution) {
                    newPayload.education = [
                      {
                        degree: formData.degree || 'Bachelor Degree',
                        institution: formData.institution || 'Calcutta University',
                        field_of_study: formData.fieldOfStudy || 'Computer Science',
                        start_year: formData.startYear ? Number(formData.startYear) : 2019,
                        end_year: formData.endYear ? Number(formData.endYear) : 2023,
                        grade: formData.grade || '8.5 CGPA',
                        description: formData.eduDescription || 'Honors in Computer Science',
                      },
                    ];
                  }
                  if (formData.expCompanyName || formData.jobTitle) {
                    newPayload.experience = [
                      {
                        company_name: formData.expCompanyName || 'Tech Solutions India',
                        job_title: formData.jobTitle || 'Software Specialist',
                        employment_type: formData.employmentType || 'Full-Time',
                        start_date: formData.startDate || '2021-06-01',
                        end_date: formData.isCurrent ? undefined : (formData.endDate || '2024-03-31'),
                        is_current: Boolean(formData.isCurrent),
                        description: formData.expDescription || 'Key contributor to enterprise software projects.',
                      },
                    ];
                  }
                } else if (selectedRole === 'Employer') {
                  newPayload.companyName = formData.companyName || 'TechCorp Bengal Software';
                  newPayload.companyDetails = {
                    name: formData.companyName || 'TechCorp Bengal Software',
                    industry: formData.industry || 'Software & IT',
                    taxId: formData.taxId || '19AAACT1234F1Z5',
                    website: formData.website || 'https://example.com',
                    companySize: formData.companySize || '50 - 100',
                  };
                  addCompany({
                    name: formData.companyName || 'TechCorp Bengal Software',
                    industry: formData.industry || 'Software & IT',
                    location: formData.location || 'Kolkata, WB',
                    employeeCount: formData.companySize || '50 - 100',
                    status: 'Pending',
                    taxId: formData.taxId || '19AAACT1234F1Z5',
                    website: formData.website || 'https://example.com',
                    logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=100',
                    verificationDocs: ['Trade_License.pdf'],
                  });
                }

                addUser(newPayload);
              } else {
                updateUser(selectedModalItem.id, formData);
              }
              handleClose();
            }}
            className="space-y-4"
          >
            {/* STEP 1 FORM: Basic Credentials */}
            {step === 1 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-300">Full Name *</label>
                    <input
                      type="text"
                      required
                      defaultValue={formData.name || selectedModalItem?.name || ''}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rahul Sen"
                      className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-300">Email Address *</label>
                    <input
                      type="email"
                      required
                      defaultValue={formData.email || selectedModalItem?.email || ''}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="user@example.com"
                      className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-300">Select Role *</label>
                    <select
                      value={formData.role || selectedModalItem?.role || 'Job Seeker'}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500 font-bold text-indigo-400"
                    >
                      <option value="Job Seeker">Job Seeker</option>
                      <option value="Employer">Employer</option>
                      <option value="Vendor">Vendor</option>
                      <option value="Recruiter">Recruiter</option>
                      <option value="Admin">Admin</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-300">Location</label>
                    <input
                      type="text"
                      defaultValue={formData.location || selectedModalItem?.location || ''}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="Kolkata, WB"
                      className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300">Phone Number</label>
                  <input
                    type="text"
                    defaultValue={formData.phone || selectedModalItem?.phone || ''}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t border-slate-800">
                  <button type="button" onClick={handleClose} className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-semibold text-slate-300">
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!formData.name && !selectedModalItem?.name) {
                        alert('Please enter Full Name');
                        return;
                      }
                      setStep(2);
                    }}
                    className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white shadow-lg shadow-indigo-600/30 flex items-center gap-1"
                  >
                    Next Step →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2 FORM: Opened Accordingly by Role */}
            {step === 2 && (
              <div className="space-y-4">
                {/* 1. VENDOR SPECIFIC FORM */}
                {(formData.role === 'Vendor' || selectedModalItem?.role === 'Vendor') && (
                  <div className="space-y-3">
                    <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
                      ⭐ Vendor Details & Entity Identification
                    </div>

                    <div>
                      <label className="text-xs font-bold text-amber-400">Vendor User ID *</label>
                      <input
                        type="text"
                        required
                        defaultValue={formData.vendorUserId || selectedModalItem?.vendorUserId || 'VEND-1001'}
                        onChange={(e) => setFormData({ ...formData, vendorUserId: e.target.value })}
                        placeholder="e.g. VEND-9042"
                        className="w-full p-2.5 rounded-xl bg-slate-950 border border-amber-500/40 text-xs text-slate-200 font-mono font-bold outline-none focus:border-amber-400"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-bold text-slate-300">Vendor Specialty / Headline</label>
                        <input
                          type="text"
                          defaultValue={formData.headline || ''}
                          onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
                          placeholder="e.g. IT Staffing & Manpower Vendor"
                          className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-slate-300">Services / Skills (Comma-separated)</label>
                        <input
                          type="text"
                          defaultValue={formData.skills || ''}
                          onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                          placeholder="Staffing, Recruitment, Contractual"
                          className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    <div className="border-t border-slate-800 pt-3 space-y-3">
                      <h4 className="text-xs font-bold text-indigo-400 flex items-center justify-between">
                        <span>🎓 Educations & Certifications</span>
                        <span className="text-[10px] text-slate-500 font-mono font-normal">Table: educations</span>
                      </h4>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <input
                          type="text"
                          defaultValue={formData.degree || ''}
                          onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                          placeholder="Degree / Trade License (degree)"
                          className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200"
                        />
                        <input
                          type="text"
                          defaultValue={formData.institution || ''}
                          onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                          placeholder="Institution / Issuing Body (institution)"
                          className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <input
                          type="text"
                          defaultValue={formData.fieldOfStudy || ''}
                          onChange={(e) => setFormData({ ...formData, fieldOfStudy: e.target.value })}
                          placeholder="Field of Study (field_of_study)"
                          className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200"
                        />
                        <input
                          type="text"
                          defaultValue={formData.grade || ''}
                          onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                          placeholder="Grade / CGPA (grade)"
                          className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200"
                        />
                      </div>
                    </div>

                    <div className="border-t border-slate-800 pt-2 space-y-2">
                      <h4 className="text-xs font-bold text-emerald-400">Experiences & Track Record (Table: experiences)</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        <input
                          type="text"
                          defaultValue={formData.companyName || ''}
                          onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                          placeholder="Agency / Client Company"
                          className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200"
                        />
                        <input
                          type="text"
                          defaultValue={formData.designation || ''}
                          onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                          placeholder="Role / Designation"
                          className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. JOB SEEKER FORM */}
                {(formData.role === 'Job Seeker' || (!formData.role && selectedModalItem?.role !== 'Employer' && selectedModalItem?.role !== 'Vendor')) && (
                  <div className="space-y-3">
                    <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
                      👤 Job Seeker Details (Tables: user_profiles, educations, experiences)
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-bold text-slate-300">Professional Headline</label>
                        <input
                          type="text"
                          defaultValue={formData.headline || ''}
                          onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
                          placeholder="e.g. Senior Full Stack Engineer"
                          className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-bold text-slate-300">Key Skills (Comma-separated)</label>
                        <input
                          type="text"
                          defaultValue={formData.skills || ''}
                          onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                          placeholder="React, Node.js, PostgreSQL"
                          className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-300">Resume Link URL</label>
                      <input
                        type="url"
                        defaultValue={formData.resumeUrl || ''}
                        onChange={(e) => setFormData({ ...formData, resumeUrl: e.target.value })}
                        placeholder="https://kormosathi.in/resumes/candidate.pdf"
                        className="w-full p-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div className="border-t border-slate-800 pt-3 space-y-3">
                      <h4 className="text-xs font-bold text-indigo-400 flex items-center justify-between">
                        <span>🎓 Education Details</span>
                        <span className="text-[10px] text-slate-500 font-mono font-normal">Table: educations</span>
                      </h4>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11px] font-semibold text-slate-300">Degree *</label>
                          <input
                            type="text"
                            defaultValue={formData.degree || ''}
                            onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                            placeholder="e.g. B.Tech / M.Sc / High School"
                            className="w-full p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
                          />
                        </div>

                        <div>
                          <label className="text-[11px] font-semibold text-slate-300">Institution *</label>
                          <input
                            type="text"
                            defaultValue={formData.institution || ''}
                            onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                            placeholder="e.g. MAKAUT / Calcutta University"
                            className="w-full p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11px] font-semibold text-slate-300">Field of Study (field_of_study)</label>
                          <input
                            type="text"
                            defaultValue={formData.fieldOfStudy || ''}
                            onChange={(e) => setFormData({ ...formData, fieldOfStudy: e.target.value })}
                            placeholder="e.g. Computer Science & Engineering"
                            className="w-full p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
                          />
                        </div>

                        <div>
                          <label className="text-[11px] font-semibold text-slate-300">Grade / CGPA / Percentage (grade)</label>
                          <input
                            type="text"
                            defaultValue={formData.grade || ''}
                            onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                            placeholder="e.g. 8.5 CGPA / 85%"
                            className="w-full p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11px] font-semibold text-slate-300">Start Year (start_year)</label>
                          <input
                            type="number"
                            defaultValue={formData.startYear || ''}
                            onChange={(e) => setFormData({ ...formData, startYear: e.target.value })}
                            placeholder="e.g. 2019"
                            className="w-full p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
                          />
                        </div>

                        <div>
                          <label className="text-[11px] font-semibold text-slate-300">End Year (end_year)</label>
                          <input
                            type="number"
                            defaultValue={formData.endYear || ''}
                            onChange={(e) => setFormData({ ...formData, endYear: e.target.value })}
                            placeholder="e.g. 2023"
                            className="w-full p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[11px] font-semibold text-slate-300">Description (description)</label>
                        <textarea
                          rows={2}
                          defaultValue={formData.eduDescription || ''}
                          onChange={(e) => setFormData({ ...formData, eduDescription: e.target.value })}
                          placeholder="e.g. Specialization in Software Systems, First Class Honors..."
                          className="w-full p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    <div className="border-t border-slate-800 pt-3 space-y-3">
                      <h4 className="text-xs font-bold text-emerald-400 flex items-center justify-between">
                        <span>💼 Work Experience Details</span>
                        <span className="text-[10px] text-slate-500 font-mono font-normal">Table: experiences</span>
                      </h4>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11px] font-semibold text-slate-300">Company Name (company_name) *</label>
                          <input
                            type="text"
                            defaultValue={formData.expCompanyName || ''}
                            onChange={(e) => setFormData({ ...formData, expCompanyName: e.target.value })}
                            placeholder="e.g. Wipro / TCS / Tech Corp"
                            className="w-full p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-emerald-500"
                          />
                        </div>

                        <div>
                          <label className="text-[11px] font-semibold text-slate-300">Job Title / Role (job_title) *</label>
                          <input
                            type="text"
                            defaultValue={formData.jobTitle || ''}
                            onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                            placeholder="e.g. Senior Software Engineer"
                            className="w-full p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-emerald-500"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div>
                          <label className="text-[11px] font-semibold text-slate-300">Employment Type (employment_type)</label>
                          <select
                            defaultValue={formData.employmentType || 'Full-Time'}
                            onChange={(e) => setFormData({ ...formData, employmentType: e.target.value })}
                            className="w-full p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-emerald-500"
                          >
                            <option value="Full-Time">Full-Time</option>
                            <option value="Part-Time">Part-Time</option>
                            <option value="Contract">Contract</option>
                            <option value="Remote">Remote</option>
                            <option value="Internship">Internship</option>
                          </select>
                        </div>

                        <div>
                          <label className="text-[11px] font-semibold text-slate-300">Start Date (start_date)</label>
                          <input
                            type="date"
                            defaultValue={formData.startDate || ''}
                            onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                            className="w-full p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-emerald-500"
                          />
                        </div>

                        <div>
                          <label className="text-[11px] font-semibold text-slate-300">End Date (end_date)</label>
                          <input
                            type="date"
                            disabled={formData.isCurrent}
                            defaultValue={formData.endDate || ''}
                            onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                            className="w-full p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-emerald-500 disabled:opacity-40"
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        <input
                          type="checkbox"
                          id="is_current_job"
                          checked={Boolean(formData.isCurrent)}
                          onChange={(e) => setFormData({ ...formData, isCurrent: e.target.checked })}
                          className="w-4 h-4 rounded bg-slate-950 border-slate-800 text-emerald-600 focus:ring-emerald-500"
                        />
                        <label htmlFor="is_current_job" className="text-xs text-slate-300 font-medium cursor-pointer">
                          Currently working in this role (is_current)
                        </label>
                      </div>

                      <div>
                        <label className="text-[11px] font-semibold text-slate-300">Role Description (description)</label>
                        <textarea
                          rows={2}
                          defaultValue={formData.expDescription || ''}
                          onChange={(e) => setFormData({ ...formData, expDescription: e.target.value })}
                          placeholder="e.g. Developed REST APIs in Laravel, managed PostgreSQL database schemas..."
                          className="w-full p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-emerald-500"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. EMPLOYER FORM */}
                {(formData.role === 'Employer' || selectedModalItem?.role === 'Employer') && (
                  <div className="space-y-3">
                    <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold">
                      🏢 Employer Corporate Details (Tables: companies & company_users)
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-bold text-slate-300">Company Name *</label>
                        <input
                          type="text"
                          required
                          defaultValue={formData.companyName || ''}
                          onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                          placeholder="e.g. TechCorp Bengal Software"
                          className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-bold text-slate-300">Industry Sector</label>
                        <input
                          type="text"
                          defaultValue={formData.industry || ''}
                          onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                          placeholder="Information Technology"
                          className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div>
                        <label className="text-xs font-bold text-slate-300">GST / Tax ID</label>
                        <input
                          type="text"
                          defaultValue={formData.taxId || ''}
                          onChange={(e) => setFormData({ ...formData, taxId: e.target.value })}
                          placeholder="19AAACT1234F1Z5"
                          className="w-full p-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-bold text-slate-300">Company Size</label>
                        <select
                          defaultValue={formData.companySize || '50 - 100'}
                          onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
                          className="w-full p-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
                        >
                          <option>1 - 10</option>
                          <option>11 - 50</option>
                          <option>50 - 100</option>
                          <option>100 - 500</option>
                          <option>500+</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-xs font-bold text-slate-300">Corporate Website</label>
                        <input
                          type="url"
                          defaultValue={formData.website || ''}
                          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                          placeholder="https://company.com"
                          className="w-full p-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. RECRUITER / ADMIN FORM */}
                {(formData.role === 'Recruiter' || formData.role === 'Admin') && (
                  <div className="space-y-3">
                    <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
                      ⚙️ Administrative Access & System Privileges
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-300">Department / Division</label>
                      <input
                        type="text"
                        defaultValue={formData.department || ''}
                        onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                        placeholder="Platform Operations / Technical Hiring"
                        className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>
                )}

                {/* Step 2 Footer Navigation */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-semibold text-slate-300 hover:bg-slate-700"
                  >
                    ← Back to Basic Credentials
                  </button>

                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white shadow-lg shadow-emerald-600/30 flex items-center gap-1"
                  >
                    Save User & Register Data
                  </button>
                </div>
              </div>
            )}
          </form>
        </Modal>
      )}

      {modalType === 'block_user' && selectedModalItem && (
        <Modal isOpen={true} onClose={handleClose} title="Block & Suspend User Account" subtitle={`User: ${selectedModalItem.name}`}>
          <div className="space-y-4">
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2 font-medium">
              <AlertTriangle className="w-5 h-5 flex-shrink-0" />
              <span>Blocking this user will prevent them from posting jobs or submitting job applications.</span>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300">Reason for Suspension</label>
              <textarea
                rows={3}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Enter violation reason (e.g. Multiple spam applications or fake credentials)..."
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-rose-500"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button onClick={handleClose} className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-semibold text-slate-300">
                Cancel
              </button>
              <button
                onClick={() => {
                  toggleUserBlockStatus(selectedModalItem.id, reason);
                  handleClose();
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-xs font-bold text-white shadow-lg shadow-rose-600/30"
              >
                Confirm Block User
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* ----------------- COMPANY MODALS ----------------- */}
      {modalType === 'verify_company' && selectedModalItem && (
        <Modal isOpen={true} onClose={handleClose} title="Verify Employer Corporate Documents" subtitle={`Company: ${selectedModalItem.name}`}>
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">GST Registration Tax ID:</span>
              <span className="font-mono font-bold text-indigo-400">{selectedModalItem.taxId || '19AAACT1234F1Z5'}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Industry Sector:</span>
              <span className="font-bold text-slate-200">{selectedModalItem.industry || 'Information Technology'}</span>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-300">Uploaded Verification Documents</h4>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                <FileText className="w-4 h-4 text-indigo-400" />
                <span>Trade_License_GST_2026.pdf</span>
              </div>
              <button onClick={() => alert('Document preview opened.')} className="px-3 py-1 rounded-lg bg-slate-800 text-xs font-bold text-indigo-300">
                View PDF
              </button>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              onClick={() => {
                verifyCompanyDocs(selectedModalItem.id, 'Rejected');
                handleClose();
              }}
              className="px-4 py-2 rounded-xl bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 text-xs font-bold border border-rose-500/30"
            >
              Reject Verification
            </button>
            <button
              onClick={() => {
                verifyCompanyDocs(selectedModalItem.id, 'Verified');
                handleClose();
              }}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/30"
            >
              Approve Verification & Grant Badge
            </button>
          </div>
        </Modal>
      )}

      {(modalType === 'add_company' || modalType === 'edit_company') && (
        <Modal isOpen={true} onClose={handleClose} title={modalType === 'add_company' ? 'Register New Company' : 'Edit Company Profile'}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (modalType === 'add_company') {
                addCompany({
                  name: formData.name || 'New Bengal Tech Ltd',
                  industry: formData.industry || 'Software & IT',
                  location: formData.location || 'Salt Lake, Kolkata',
                  employeeCount: formData.employeeCount || '50 - 100',
                  status: 'Pending',
                  taxId: formData.taxId || '19AAACT9999F1Z5',
                  website: formData.website || 'https://example.com',
                  logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=100',
                  verificationDocs: ['Trade_License.pdf'],
                });
              } else {
                updateCompany(selectedModalItem.id, formData);
              }
              handleClose();
            }}
            className="space-y-4"
          >
            <div>
              <label className="text-xs font-bold text-slate-300">Company Name</label>
              <input
                type="text"
                required
                defaultValue={formData.name || selectedModalItem?.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="TechCorp Bengal Software"
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-300">Industry</label>
                <input
                  type="text"
                  defaultValue={formData.industry || selectedModalItem?.industry || ''}
                  onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                  placeholder="Information Technology"
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300">GST / Tax ID</label>
                <input
                  type="text"
                  defaultValue={formData.taxId || selectedModalItem?.taxId || ''}
                  onChange={(e) => setFormData({ ...formData, taxId: e.target.value })}
                  placeholder="19AAACT1234F1Z5"
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t border-slate-800">
              <button type="button" onClick={handleClose} className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-semibold text-slate-300">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded-xl bg-indigo-600 text-xs font-bold text-white shadow-lg shadow-indigo-600/30">
                Save Company
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* ----------------- JOB MODALS ----------------- */}
      {(modalType === 'add_job' || modalType === 'edit_job') && (
        <Modal isOpen={true} onClose={handleClose} title={modalType === 'add_job' ? 'Post New Job Opportunity' : 'Edit Job Post'}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (modalType === 'add_job') {
                addJob({
                  title: formData.title || 'Senior Software Engineer',
                  company: formData.company || 'TechCorp Bengal Software',
                  companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=100',
                  location: formData.location || 'Kolkata (Hybrid)',
                  category: formData.category || 'Software & IT',
                  type: formData.type || 'Full-Time',
                  salary: formData.salary || '₹10,00,000 - ₹15,00,000 / yr',
                  status: 'Active',
                  expiryDate: '2026-03-31',
                });
              } else {
                updateJob(selectedModalItem.id, formData);
              }
              handleClose();
            }}
            className="space-y-4"
          >
            <div>
              <label className="text-xs font-bold text-slate-300">Job Title</label>
              <input
                type="text"
                required
                defaultValue={formData.title || selectedModalItem?.title || ''}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Senior Full Stack React Developer"
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-300">Company</label>
                <input
                  type="text"
                  required
                  defaultValue={formData.company || selectedModalItem?.company || ''}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="TechCorp Bengal Software"
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300">Salary Package</label>
                <input
                  type="text"
                  defaultValue={formData.salary || selectedModalItem?.salary || ''}
                  onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                  placeholder="₹12,00,000 - ₹18,00,000 / yr"
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t border-slate-800">
              <button type="button" onClick={handleClose} className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-semibold text-slate-300">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded-xl bg-indigo-600 text-xs font-bold text-white shadow-lg shadow-indigo-600/30">
                Save Job Listing
              </button>
            </div>
          </form>
        </Modal>
      )}

      {modalType === 'approve_job' && selectedModalItem && (
        <Modal isOpen={true} onClose={handleClose} title="Approve Job Listing" subtitle={`Job: ${selectedModalItem.title}`}>
          <p className="text-xs text-slate-300">Approve and publish this job listing to the live Kormosathi portal?</p>
          <div className="flex justify-end gap-2 pt-4 border-t border-slate-800">
            <button onClick={handleClose} className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-semibold text-slate-300">
              Cancel
            </button>
            <button
              onClick={() => {
                approveJob(selectedModalItem.id);
                handleClose();
              }}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white shadow-lg shadow-emerald-600/30"
            >
              Approve & Publish Live
            </button>
          </div>
        </Modal>
      )}

      {/* ----------------- MASTER DATA MODALS ----------------- */}
      {(modalType === 'add_master' || modalType === 'edit_master') && (
        <Modal isOpen={true} onClose={handleClose} title={modalType === 'add_master' ? 'Add Master Data Item' : 'Edit Master Data Item'}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const type = navigation.activeSubModule;
              if (modalType === 'add_master') {
                addMasterItem(type, {
                  name: formData.name || 'New Category Item',
                  code: formData.code || 'CAT-NEW',
                  status: 'Active',
                  count: 0,
                });
              } else {
                updateMasterItem(type, selectedModalItem.id, formData);
              }
              handleClose();
            }}
            className="space-y-4"
          >
            <div>
              <label className="text-xs font-bold text-slate-300">Title / Name</label>
              <input
                type="text"
                required
                defaultValue={formData.name || selectedModalItem?.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Item title..."
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300">Code / Tag</label>
              <input
                type="text"
                defaultValue={formData.code || selectedModalItem?.code || ''}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                placeholder="e.g. IT-01"
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t border-slate-800">
              <button type="button" onClick={handleClose} className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-semibold text-slate-300">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded-xl bg-indigo-600 text-xs font-bold text-white shadow-lg shadow-indigo-600/30">
                Save Item
              </button>
            </div>
          </form>
        </Modal>
      )}

      {modalType === 'delete_master' && selectedModalItem && (
        <Modal isOpen={true} onClose={handleClose} title="Confirm Delete Master Item">
          <p className="text-xs text-slate-300">Are you sure you want to delete <strong>{selectedModalItem.name}</strong>?</p>
          <div className="flex justify-end gap-2 pt-4 border-t border-slate-800">
            <button onClick={handleClose} className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-semibold text-slate-300">
              Cancel
            </button>
            <button
              onClick={() => {
                deleteMasterItem(navigation.activeSubModule, selectedModalItem.id);
                handleClose();
              }}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-xs font-bold text-white shadow-lg shadow-rose-600/30"
            >
              Confirm Delete
            </button>
          </div>
        </Modal>
      )}
    </>
  );
};
