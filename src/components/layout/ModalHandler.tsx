import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useData } from '../../context/DataContext';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import {
  FileText,
  Trash2,
  AlertTriangle,
  ExternalLink,
  Calendar,
  CheckCircle2,
  Edit3,
  Briefcase,
  Mail,
  Phone,
  Upload,
  Loader2,
  DollarSign,
  User,
  XCircle,
  FileCheck,
  Building,
  Image as ImageIcon,
} from 'lucide-react';

export const ModalHandler: React.FC = () => {
  const { selectedModalItem, setSelectedModalItem, modalType, setModalType, navigation, showToast } = useApp();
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
    jobs,
    addApplication,
    updateApplication,
    deleteApplication,
    updateApplicationStatus,
    uploadResume,
    addMasterItem,
    updateMasterItem,
    deleteMasterItem,
    addBlog,
    updateBlog,
    deleteBlog,
    uploadBlogImage,
    addContentItem,
    updateContentItem,
    deleteContentItem,
  } = useData();

  // Local form state
  const [formData, setFormData] = useState<any>({});
  const [reason, setReason] = useState<string>('');
  const [step, setStep] = useState<number>(1);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeUploading, setResumeUploading] = useState<boolean>(false);
  const [blogImageUploading, setBlogImageUploading] = useState<boolean>(false);
  const [blogImageUploadSuccess, setBlogImageUploadSuccess] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleClose = () => {
    setModalType(null);
    setSelectedModalItem(null);
    setFormData({});
    setReason('');
    setStep(1);
    setResumeFile(null);
    setResumeUploading(false);
    setBlogImageUploading(false);
    setBlogImageUploadSuccess(null);
    setIsSubmitting(false);
  };

  const handleBlogImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file (JPEG, PNG, WebP, SVG, AVIF).');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      showToast('Image size exceeds 10MB limit.');
      return;
    }

    setBlogImageUploading(true);
    setBlogImageUploadSuccess(null);
    try {
      const res = await uploadBlogImage(file);
      if (res && res.url) {
        setFormData((prev: any) => ({
          ...prev,
          image: res.url,
        }));
        setBlogImageUploadSuccess(`Saved to backend: ${res.fileName || file.name}`);
        showToast('Blog image uploaded and saved in backend/public/uploads/blog!');
      }
    } catch (err: any) {
      showToast(err?.message || 'Failed to upload blog image to backend server.');
    } finally {
      setBlogImageUploading(false);
      e.target.value = '';
    }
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
                  joinedDate: formData.joinedDate || new Date().toISOString().split('T')[0],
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

                  <div>
                    <label className="text-xs font-bold text-slate-300">Registration / Joined Date *</label>
                    <input
                      type="date"
                      defaultValue={formData.joinedDate || selectedModalItem?.joinedDate || new Date().toISOString().split('T')[0]}
                      onChange={(e) => setFormData({ ...formData, joinedDate: e.target.value })}
                      onClick={(e) => {
                        try {
                          e.currentTarget.showPicker();
                        } catch (err) {}
                      }}
                      style={{ colorScheme: 'dark' }}
                      className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-indigo-500 cursor-pointer"
                    />
                  </div>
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
                            onClick={(e) => {
                              try {
                                e.currentTarget.showPicker();
                              } catch (err) {}
                            }}
                            style={{ colorScheme: 'dark' }}
                            className="w-full p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-emerald-500 cursor-pointer"
                          />
                        </div>

                        <div>
                          <label className="text-[11px] font-semibold text-slate-300">End Date (end_date)</label>
                          <input
                            type="date"
                            disabled={formData.isCurrent}
                            defaultValue={formData.endDate || ''}
                            onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                            onClick={(e) => {
                              try {
                                e.currentTarget.showPicker();
                              } catch (err) {}
                            }}
                            style={{ colorScheme: 'dark' }}
                            className="w-full p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 outline-none focus:border-emerald-500 disabled:opacity-40 cursor-pointer"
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

      {/* ----------------- APPLICATION MODALS ----------------- */}

      {/* VIEW APPLICATION MODAL */}
      {modalType === 'view_application' && selectedModalItem && (
        <Modal isOpen={true} onClose={handleClose} title="Job Application Review" subtitle={`Application: ${selectedModalItem.id}`}>
          <div className="space-y-4">
            {/* Candidate Header Profile Card */}
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-950 border border-slate-800">
              <img
                src={selectedModalItem.candidateAvatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150'}
                alt={selectedModalItem.candidateName}
                className="w-16 h-16 rounded-2xl object-cover ring-2 ring-indigo-500/30 shadow-md"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150';
                }}
              />
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-base font-extrabold text-white">{selectedModalItem.candidateName}</h3>
                  {selectedModalItem.status === 'New' && <Badge variant="emerald">New Submission</Badge>}
                  {selectedModalItem.status === 'Shortlisted' && <Badge variant="amber">Shortlisted</Badge>}
                  {selectedModalItem.status === 'Interview' && <Badge variant="cyan">Interview Stage</Badge>}
                  {selectedModalItem.status === 'Selected' && <Badge variant="indigo">Selected / Hired</Badge>}
                  {selectedModalItem.status === 'Rejected' && <Badge variant="rose">Rejected</Badge>}
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-400 mt-1 flex-wrap">
                  <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-slate-500" /> {selectedModalItem.candidateEmail}</span>
                  {selectedModalItem.candidatePhone && (
                    <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-slate-500" /> {selectedModalItem.candidatePhone}</span>
                  )}
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-slate-500" /> Applied: {selectedModalItem.appliedDate}</span>
                </div>
              </div>
            </div>

            {/* Position & Compensation Card */}
            <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1">
                  <Briefcase className="w-3 h-3 text-indigo-400" /> Applied Role
                </span>
                <p className="font-bold text-slate-200 mt-0.5">{selectedModalItem.jobTitle}</p>
                <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                  <Building className="w-3 h-3 text-slate-500" /> {selectedModalItem.company}
                </p>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1">
                  <DollarSign className="w-3 h-3 text-emerald-400" /> Experience & Compensation
                </span>
                <p className="font-bold text-slate-200 mt-0.5">{selectedModalItem.experience}</p>
                <p className="text-[11px] text-emerald-400 font-bold mt-0.5">Expected: {selectedModalItem.expectedSalary}</p>
              </div>
            </div>

            {/* Resume Document Box */}
            <div className="p-3.5 rounded-xl bg-indigo-950/20 border border-indigo-500/20">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-white">Candidate Resume Document</h5>
                    <p className="text-[11px] text-slate-400">Attached PDF/Document for Recruiter Evaluation</p>
                  </div>
                </div>
                {selectedModalItem.resumeUrl ? (
                  <a
                    href={selectedModalItem.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1 shadow-md shadow-indigo-600/30 transition-all hover:scale-105"
                  >
                    <span>View Resume</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="text-xs text-slate-500 italic">No resume attached</span>
                )}
              </div>
            </div>

            {/* Cover Note */}
            {selectedModalItem.coverNote && (
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <h5 className="text-[11px] uppercase font-bold text-slate-400 mb-1">Candidate Cover Note</h5>
                <p className="text-xs text-slate-300 leading-relaxed italic whitespace-pre-line">
                  "{selectedModalItem.coverNote}"
                </p>
              </div>
            )}

            {/* Stage Quick Movement Controls */}
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
              <span className="text-[10px] uppercase font-bold text-slate-400">Change Pipeline Stage</span>
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => {
                    updateApplicationStatus(selectedModalItem.id, 'New');
                    setSelectedModalItem({ ...selectedModalItem, status: 'New' });
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-all ${
                    selectedModalItem.status === 'New'
                      ? 'bg-emerald-600 text-white border-emerald-500 shadow-sm'
                      : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-emerald-400 hover:border-emerald-500/30'
                  }`}
                >
                  New
                </button>
                <button
                  onClick={() => {
                    updateApplicationStatus(selectedModalItem.id, 'Shortlisted');
                    setSelectedModalItem({ ...selectedModalItem, status: 'Shortlisted' });
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-all ${
                    selectedModalItem.status === 'Shortlisted'
                      ? 'bg-amber-600 text-white border-amber-500 shadow-sm'
                      : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-amber-400 hover:border-amber-500/30'
                  }`}
                >
                  Shortlist
                </button>
                <button
                  onClick={() => {
                    setModalType('schedule_interview');
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-all ${
                    selectedModalItem.status === 'Interview'
                      ? 'bg-cyan-600 text-white border-cyan-500 shadow-sm'
                      : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-cyan-400 hover:border-cyan-500/30'
                  }`}
                >
                  Schedule Interview
                </button>
                <button
                  onClick={() => {
                    setModalType('select_candidate');
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-all ${
                    selectedModalItem.status === 'Selected'
                      ? 'bg-purple-600 text-white border-purple-500 shadow-sm'
                      : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-purple-400 hover:border-purple-500/30'
                  }`}
                >
                  Hire Candidate
                </button>
                <button
                  onClick={() => {
                    updateApplicationStatus(selectedModalItem.id, 'Rejected');
                    setSelectedModalItem({ ...selectedModalItem, status: 'Rejected' });
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-all ${
                    selectedModalItem.status === 'Rejected'
                      ? 'bg-rose-600 text-white border-rose-500 shadow-sm'
                      : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-rose-400 hover:border-rose-500/30'
                  }`}
                >
                  Decline
                </button>
              </div>
            </div>

            {/* Modal Bottom Actions */}
            <div className="flex items-center justify-between gap-2 pt-4 border-t border-slate-800">
              <button
                onClick={() => {
                  setModalType('delete_application');
                }}
                className="px-3.5 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 font-bold text-xs border border-rose-500/30 flex items-center gap-1.5 transition-all"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setFormData({
                      candidateName: selectedModalItem.candidateName,
                      candidateEmail: selectedModalItem.candidateEmail,
                      candidatePhone: selectedModalItem.candidatePhone || '',
                      jobId: selectedModalItem.jobId,
                      jobTitle: selectedModalItem.jobTitle,
                      company: selectedModalItem.company,
                      experience: selectedModalItem.experience,
                      expectedSalary: selectedModalItem.expectedSalary,
                      status: selectedModalItem.status,
                      resumeUrl: selectedModalItem.resumeUrl || '',
                      coverNote: selectedModalItem.coverNote || '',
                    });
                    setModalType('edit_application');
                  }}
                  className="px-4 py-2 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 font-bold text-xs border border-indigo-500/30 flex items-center gap-1.5 transition-all"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Application</span>
                </button>
                <button
                  onClick={handleClose}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* ADD / EDIT APPLICATION MODAL */}
      {(modalType === 'add_application' || modalType === 'edit_application') && (
        <Modal
          isOpen={true}
          onClose={handleClose}
          title={modalType === 'add_application' ? 'Add Candidate Job Application' : `Edit Application (${formData.candidateName || selectedModalItem?.candidateName})`}
          subtitle={modalType === 'add_application' ? 'Create new candidate submission directly in MySQL database' : `ID: ${selectedModalItem?.id}`}
        >
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setIsSubmitting(true);
              try {
                let uploadedResumeUrl = formData.resumeUrl || selectedModalItem?.resumeUrl || '';

                // If user selected a new file, upload it first
                if (resumeFile) {
                  setResumeUploading(true);
                  const uploadRes = await uploadResume(resumeFile);
                  if (uploadRes && uploadRes.url) {
                    uploadedResumeUrl = uploadRes.url;
                  }
                  setResumeUploading(false);
                }

                const selectedJob = jobs.find((j) => j.id === (formData.jobId || selectedModalItem?.jobId)) || jobs[0];

                const payload: any = {
                  candidateName: formData.candidateName || (modalType === 'edit_application' ? selectedModalItem?.candidateName : 'New Applicant'),
                  candidateEmail: formData.candidateEmail || (modalType === 'edit_application' ? selectedModalItem?.candidateEmail : 'applicant@example.com'),
                  candidatePhone: formData.candidatePhone ?? (modalType === 'edit_application' ? selectedModalItem?.candidatePhone : ''),
                  jobId: formData.jobId || selectedModalItem?.jobId || selectedJob?.id || 'JOB-1',
                  jobTitle: selectedJob ? selectedJob.title : (formData.jobTitle || selectedModalItem?.jobTitle || 'Full Stack Developer'),
                  company: selectedJob ? selectedJob.company : (formData.company || selectedModalItem?.company || 'TechCorp Digital India'),
                  experience: formData.experience || (modalType === 'edit_application' ? selectedModalItem?.experience : '3 Years Exp'),
                  expectedSalary: formData.expectedSalary || (modalType === 'edit_application' ? selectedModalItem?.expectedSalary : '₹12,00,000 / yr'),
                  status: formData.status || selectedModalItem?.status || 'New',
                  coverNote: formData.coverNote ?? selectedModalItem?.coverNote ?? '',
                  resumeUrl: uploadedResumeUrl || 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
                };

                if (modalType === 'add_application') {
                  await addApplication(payload);
                } else {
                  await updateApplication(selectedModalItem.id, payload);
                }
                handleClose();
              } catch (err) {
                console.error('Failed to submit application form:', err);
              } finally {
                setIsSubmitting(false);
                setResumeUploading(false);
              }
            }}
            className="space-y-4 text-xs"
          >
            {/* Candidate Identity */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  Candidate Full Name <span className="text-rose-400">*</span>
                </label>
                <div className="relative">
                  <User className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    defaultValue={formData.candidateName ?? selectedModalItem?.candidateName ?? ''}
                    onChange={(e) => setFormData({ ...formData, candidateName: e.target.value })}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  Email Address <span className="text-rose-400">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    defaultValue={formData.candidateEmail ?? selectedModalItem?.candidateEmail ?? ''}
                    onChange={(e) => setFormData({ ...formData, candidateEmail: e.target.value })}
                    placeholder="e.g. candidate@example.com"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            </div>

            {/* Phone & Job Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">Mobile / Contact Phone</label>
                <div className="relative">
                  <Phone className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="text"
                    defaultValue={formData.candidatePhone ?? selectedModalItem?.candidatePhone ?? ''}
                    onChange={(e) => setFormData({ ...formData, candidatePhone: e.target.value })}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  Applied Job Position <span className="text-rose-400">*</span>
                </label>
                <select
                  defaultValue={formData.jobId || selectedModalItem?.jobId || jobs[0]?.id || ''}
                  onChange={(e) => setFormData({ ...formData, jobId: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:border-indigo-500"
                >
                  {jobs.map((job) => (
                    <option key={job.id} value={job.id}>
                      {job.title} ({job.company})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Experience, Expected Salary, Stage */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">Total Experience</label>
                <input
                  type="text"
                  defaultValue={formData.experience ?? selectedModalItem?.experience ?? '3 Years Exp'}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  placeholder="e.g. 4 Years Exp"
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">Expected Salary</label>
                <input
                  type="text"
                  defaultValue={formData.expectedSalary ?? selectedModalItem?.expectedSalary ?? '₹12,00,000 / yr'}
                  onChange={(e) => setFormData({ ...formData, expectedSalary: e.target.value })}
                  placeholder="e.g. ₹15,00,000 / yr"
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">Pipeline Stage</label>
                <select
                  defaultValue={formData.status || selectedModalItem?.status || 'New'}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:border-indigo-500"
                >
                  <option value="New">New</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Interview">Interview</option>
                  <option value="Selected">Selected / Hired</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>

            {/* RESUME UPLOAD SECTION */}
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5">
              <label className="block text-[11px] font-bold text-slate-300">
                Upload Candidate Resume (PDF, DOC, DOCX)
              </label>

              <div className="flex flex-col sm:flex-row items-center gap-3">
                <label className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 font-bold border border-indigo-500/30 cursor-pointer flex items-center justify-center gap-2 transition-all">
                  <Upload className="w-4 h-4 text-indigo-400" />
                  <span>Choose Resume File</span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        setResumeFile(e.target.files[0]);
                      }
                    }}
                  />
                </label>

                {resumeFile ? (
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs">
                    <FileCheck className="w-4 h-4" />
                    <span className="font-semibold">{resumeFile.name} ({(resumeFile.size / 1024).toFixed(1)} KB)</span>
                    <button
                      type="button"
                      onClick={() => setResumeFile(null)}
                      className="ml-1 text-slate-400 hover:text-rose-400"
                      title="Clear file"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <span className="text-[11px] text-slate-400">
                    {formData.resumeUrl || selectedModalItem?.resumeUrl
                      ? `Current resume: ${(formData.resumeUrl || selectedModalItem?.resumeUrl || '').split('/').pop()}`
                      : 'Max file size 10MB (Stored in Laravel backend storage)'}
                  </span>
                )}
              </div>

              {/* Or direct URL */}
              <div className="pt-2 border-t border-slate-800/80">
                <span className="text-[10px] text-slate-500 block mb-1">Or direct Resume document URL:</span>
                <input
                  type="url"
                  defaultValue={formData.resumeUrl ?? selectedModalItem?.resumeUrl ?? ''}
                  onChange={(e) => setFormData({ ...formData, resumeUrl: e.target.value })}
                  placeholder="https://example.com/resumes/candidate.pdf"
                  className="w-full p-2 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-300 outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Cover Note */}
            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">Cover Letter / Recruiter Note</label>
              <textarea
                rows={3}
                defaultValue={formData.coverNote ?? selectedModalItem?.coverNote ?? ''}
                onChange={(e) => setFormData({ ...formData, coverNote: e.target.value })}
                placeholder="Candidate background notes, strengths, reason for application..."
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:border-indigo-500 resize-none"
              ></textarea>
            </div>

            {/* Submit & Cancel */}
            <div className="flex justify-end gap-2 pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || resumeUploading}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-indigo-600/30 transition-all disabled:opacity-50"
              >
                {isSubmitting || resumeUploading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{resumeUploading ? 'Uploading Resume...' : 'Saving...'}</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{modalType === 'add_application' ? 'Create Application' : 'Save Changes'}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* SCHEDULE INTERVIEW MODAL */}
      {modalType === 'schedule_interview' && selectedModalItem && (
        <Modal
          isOpen={true}
          onClose={handleClose}
          title="Schedule Candidate Interview"
          subtitle={`Candidate: ${selectedModalItem.candidateName} • Job: ${selectedModalItem.jobTitle}`}
        >
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setIsSubmitting(true);
              const interviewDate = formData.interviewDate || new Date(Date.now() + 86400000).toISOString().slice(0, 16);
              const interviewType = formData.interviewType || 'Technical Assessment Round (Google Meet)';
              const notes = `Interview scheduled for ${interviewDate} (${interviewType}). ${formData.interviewNotes || ''}`;
              
              await updateApplicationStatus(selectedModalItem.id, 'Interview', notes);
              setIsSubmitting(false);
              handleClose();
            }}
            className="space-y-4 text-xs"
          >
            <div className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/20 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-xs">{selectedModalItem.candidateName}</h4>
                <p className="text-[11px] text-cyan-400">{selectedModalItem.jobTitle} • {selectedModalItem.company}</p>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">
                Interview Appointment Date & Time <span className="text-rose-400">*</span>
              </label>
              <input
                type="datetime-local"
                required
                defaultValue={new Date(Date.now() + 86400000).toISOString().slice(0, 16)}
                onChange={(e) => setFormData({ ...formData, interviewDate: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">Interview Round / Mode</label>
              <select
                defaultValue="Technical Assessment Round (Google Meet)"
                onChange={(e) => setFormData({ ...formData, interviewType: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:border-cyan-500"
              >
                <option value="Technical Assessment Round (Google Meet)">Technical Assessment Round (Google Meet)</option>
                <option value="HR Screening Call (Telephonic)">HR Screening Call (Telephonic)</option>
                <option value="System Design & Architecture (Zoom)">System Design & Architecture (Zoom)</option>
                <option value="Final Management & Culture Fit (In-Person)">Final Management & Culture Fit (In-Person)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">Interviewer & Meeting Instructions</label>
              <textarea
                rows={3}
                placeholder="Add meeting link (e.g. meet.google.com/abc-xyz) and interviewer notes..."
                onChange={(e) => setFormData({ ...formData, interviewNotes: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:border-cyan-500 resize-none"
              ></textarea>
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t border-slate-800">
              <button type="button" onClick={handleClose} className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold">
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold flex items-center gap-1.5 shadow-lg shadow-cyan-600/30 disabled:opacity-50"
              >
                <Calendar className="w-4 h-4" />
                <span>Confirm & Schedule Interview</span>
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* SELECT & HIRE CANDIDATE MODAL */}
      {modalType === 'select_candidate' && selectedModalItem && (
        <Modal
          isOpen={true}
          onClose={handleClose}
          title="Offer Position & Hire Candidate"
          subtitle={`Candidate: ${selectedModalItem.candidateName} • Job: ${selectedModalItem.jobTitle}`}
        >
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setIsSubmitting(true);
              const ctc = formData.offeredCtc || selectedModalItem.expectedSalary;
              const notes = `Selected candidate for hire. Offered CTC: ${ctc}. Tentative joining: ${formData.joiningDate || 'Immediate'}. ${formData.offerNotes || ''}`;
              
              await updateApplicationStatus(selectedModalItem.id, 'Selected', notes);
              setIsSubmitting(false);
              handleClose();
            }}
            className="space-y-4 text-xs"
          >
            <div className="p-3.5 rounded-xl bg-purple-950/20 border border-purple-500/20 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-600/20 text-purple-400">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-xs">{selectedModalItem.candidateName}</h4>
                <p className="text-[11px] text-purple-400 font-semibold">{selectedModalItem.jobTitle} • {selectedModalItem.company}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">Offered Annual CTC</label>
                <input
                  type="text"
                  defaultValue={selectedModalItem.expectedSalary || '₹14,50,000 / yr'}
                  onChange={(e) => setFormData({ ...formData, offeredCtc: e.target.value })}
                  placeholder="e.g. ₹16,00,000 / yr"
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">Tentative Joining Date</label>
                <input
                  type="date"
                  defaultValue={new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0]}
                  onChange={(e) => setFormData({ ...formData, joiningDate: e.target.value })}
                  onClick={(e) => {
                    try {
                      e.currentTarget.showPicker();
                    } catch (err) {}
                  }}
                  style={{ colorScheme: 'dark' }}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:border-purple-500 cursor-pointer"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">Offer Letter / Recruiter Notes</label>
              <textarea
                rows={3}
                placeholder="Offer notes, probation terms, bonus package details..."
                onChange={(e) => setFormData({ ...formData, offerNotes: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:border-purple-500 resize-none"
              ></textarea>
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t border-slate-800">
              <button type="button" onClick={handleClose} className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold">
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold flex items-center gap-1.5 shadow-lg shadow-purple-600/30 disabled:opacity-50"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Confirm Hire & Advance Stage</span>
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* DELETE APPLICATION CONFIRMATION MODAL */}
      {modalType === 'delete_application' && selectedModalItem && (
        <Modal
          isOpen={true}
          onClose={handleClose}
          title="Confirm Delete Application"
          subtitle={`Application ID: ${selectedModalItem.id}`}
        >
          <div className="space-y-4 text-xs">
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <h5 className="font-bold text-white text-xs mb-1">Permanent Removal</h5>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  Are you sure you want to delete the job application for <strong className="text-white">{selectedModalItem.candidateName}</strong> applying for <strong className="text-indigo-300">{selectedModalItem.jobTitle}</strong>? This action will permanently remove the record from the database.
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  await deleteApplication(selectedModalItem.id);
                  handleClose();
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold flex items-center gap-1.5 shadow-lg shadow-rose-600/30"
              >
                <Trash2 className="w-4 h-4" />
                <span>Confirm Delete</span>
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* ----------------- DYNAMIC BLOG CMS MODALS ----------------- */}
      {(modalType === 'add_blog' ||
        modalType === 'edit_blog' ||
        (modalType === 'add_content' && navigation.activeSubModule === 'content_blog') ||
        (modalType === 'edit_content' && selectedModalItem?.type === 'Blog')) && (
        <Modal
          isOpen={true}
          onClose={handleClose}
          title={selectedModalItem ? 'Edit Blog Article' : 'Create & Publish New Blog Article'}
          subtitle="Configure article headline, author credentials, featured image, SEO slug, and full editorial content"
        >
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setIsSubmitting(true);

              const rawTags = formData.tags !== undefined ? formData.tags : selectedModalItem?.tags;
              const formattedTags = Array.isArray(rawTags)
                ? rawTags
                : typeof rawTags === 'string'
                ? rawTags.split(',').map((t: string) => t.trim()).filter(Boolean)
                : ['Career Advice'];

              const payload: any = {
                title: formData.title || selectedModalItem?.title || 'Untitled Article',
                slug:
                  formData.slug ||
                  selectedModalItem?.slug ||
                  (formData.title || selectedModalItem?.title || '')
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, '-')
                    .replace(/(^-|-$)+/g, ''),
                type: 'Blog',
                category: formData.category || selectedModalItem?.category || 'Career Advice',
                author: formData.author || selectedModalItem?.author || 'JOBKORO Career Desk',
                authorRole: formData.authorRole || selectedModalItem?.authorRole || 'Career Strategist & Hiring Analyst',
                authorAvatar:
                  formData.authorAvatar ||
                  selectedModalItem?.authorAvatar ||
                  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
                readTime: formData.readTime || selectedModalItem?.readTime || '5 min read',
                status: formData.status || selectedModalItem?.status || 'Published',
                isFeatured: formData.isFeatured !== undefined ? formData.isFeatured : Boolean(selectedModalItem?.isFeatured),
                image:
                  formData.image ||
                  selectedModalItem?.image ||
                  'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1200',
                summary: formData.summary || selectedModalItem?.summary || '',
                content:
                  formData.content ||
                  selectedModalItem?.content ||
                  'Write comprehensive, actionable guidance for Indian job seekers and employers here.',
                tags: formattedTags,
                views: formData.views !== undefined ? Number(formData.views) : selectedModalItem?.views || 0,
              };

              try {
                if (selectedModalItem && selectedModalItem.id) {
                  await updateBlog(selectedModalItem.id, payload);
                  showToast('Blog article updated successfully!');
                } else {
                  await addBlog(payload);
                  showToast('New blog article published to Jobkoro!');
                }
              } catch (err) {
                console.error(err);
              } finally {
                setIsSubmitting(false);
                handleClose();
              }
            }}
            className="space-y-4 text-xs"
          >
            {/* Title & Slug */}
            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  Article Title / Headline <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  defaultValue={formData.title || selectedModalItem?.title || ''}
                  onChange={(e) => {
                    const titleVal = e.target.value;
                    const autoSlug = titleVal
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, '-')
                      .replace(/(^-|-$)+/g, '');
                    setFormData({
                      ...formData,
                      title: titleVal,
                      ...(!formData.slug && !selectedModalItem?.slug ? { slug: autoSlug } : {}),
                    });
                  }}
                  placeholder="e.g. Top 10 High-Paying IT Skills in India for 2026"
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:border-orange-500 font-semibold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">
                    URL Slug (SEO friendly)
                  </label>
                  <div className="flex items-center rounded-xl bg-slate-950 border border-slate-800 overflow-hidden">
                    <span className="px-2.5 py-2.5 text-[10px] text-slate-500 bg-slate-900 border-r border-slate-800 select-none">
                      /blog/
                    </span>
                    <input
                      type="text"
                      value={
                        formData.slug !== undefined
                          ? formData.slug
                          : selectedModalItem?.slug || ''
                      }
                      onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                      placeholder="top-10-it-skills-2026"
                      className="w-full p-2 bg-transparent text-slate-200 outline-none text-xs font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">
                    Category <span className="text-rose-400">*</span>
                  </label>
                  <select
                    defaultValue={formData.category || selectedModalItem?.category || 'Career Advice'}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:border-orange-500 font-bold text-orange-400"
                  >
                    <option value="Career Advice">Career Advice</option>
                    <option value="Resume Tips">Resume Tips</option>
                    <option value="Interview Prep">Interview Prep</option>
                    <option value="Salary Trends">Salary Trends</option>
                    <option value="Govt Jobs">Govt Jobs</option>
                    <option value="Work Culture">Work Culture</option>
                    <option value="Software & IT">Software & IT</option>
                    <option value="Hiring Trends">Hiring Trends</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Author Credentials & Read Time */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">Author Name</label>
                <input
                  type="text"
                  defaultValue={formData.author || selectedModalItem?.author || 'JOBKORO Career Desk'}
                  onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                  placeholder="e.g. Amitabh Dutta"
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">Author Title / Role</label>
                <input
                  type="text"
                  defaultValue={formData.authorRole || selectedModalItem?.authorRole || 'Career Strategist & Hiring Analyst'}
                  onChange={(e) => setFormData({ ...formData, authorRole: e.target.value })}
                  placeholder="e.g. Senior HR Consultant"
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">Estimated Read Time</label>
                <input
                  type="text"
                  defaultValue={formData.readTime || selectedModalItem?.readTime || '5 min read'}
                  onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
                  placeholder="e.g. 6 min read"
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:border-orange-500"
                />
              </div>
            </div>

            {/* Publication Status & Feature Switch */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 rounded-2xl bg-slate-950 border border-slate-800 items-center">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">Publication Status</label>
                <select
                  defaultValue={formData.status || selectedModalItem?.status || 'Published'}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 outline-none focus:border-orange-500 font-bold"
                >
                  <option value="Published">Published (Live)</option>
                  <option value="Draft">Draft (Internal)</option>
                  <option value="Scheduled">Scheduled</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">Reader Views Count</label>
                <input
                  type="number"
                  defaultValue={formData.views !== undefined ? formData.views : selectedModalItem?.views || 0}
                  onChange={(e) => setFormData({ ...formData, views: Number(e.target.value) })}
                  className="w-full p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 outline-none focus:border-orange-500"
                />
              </div>

              <div className="flex items-center gap-2 pt-4 sm:pt-0">
                <input
                  type="checkbox"
                  id="modal_is_featured"
                  defaultChecked={formData.isFeatured !== undefined ? formData.isFeatured : Boolean(selectedModalItem?.isFeatured)}
                  onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                  className="w-4 h-4 rounded bg-slate-900 border-slate-700 text-orange-500 focus:ring-orange-500"
                />
                <label htmlFor="modal_is_featured" className="text-xs font-bold text-amber-300 cursor-pointer">
                  ⭐ Highlight as Featured Story
                </label>
              </div>
            </div>

            {/* Cover Image & File Upload */}
            <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <label className="block text-[11px] font-bold text-slate-200">
                    Featured Cover Image <span className="text-rose-400">*</span>
                  </label>
                  <p className="text-[10px] text-slate-400">
                    Upload an image file directly (stored in <code className="text-orange-400 font-mono">backend/public/uploads/blog</code>) or enter a custom URL.
                  </p>
                </div>
                {(formData.image || selectedModalItem?.image) && (
                  <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    <CheckCircle2 className="w-3 h-3" /> Image Active
                  </span>
                )}
              </div>

              {/* Upload Drop/Pick Area + Live Preview */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                {/* File Upload Trigger */}
                <div className="sm:col-span-8">
                  <input
                    type="file"
                    id="blog_cover_image_file_input"
                    accept="image/*"
                    onChange={handleBlogImageFileChange}
                    className="hidden"
                  />
                  <label
                    htmlFor="blog_cover_image_file_input"
                    className={`flex items-center gap-3 p-3 rounded-xl border-2 border-dashed cursor-pointer transition-all ${
                      blogImageUploading
                        ? 'border-orange-500/50 bg-orange-500/10 opacity-70 pointer-events-none'
                        : 'border-slate-700 hover:border-orange-500/60 bg-slate-900/60 hover:bg-slate-900 text-slate-300 hover:text-white'
                    }`}
                  >
                    {blogImageUploading ? (
                      <>
                        <Loader2 className="w-5 h-5 text-orange-400 animate-spin shrink-0 ml-1" />
                        <div className="text-left">
                          <p className="text-xs font-bold text-orange-400">Uploading image to backend...</p>
                          <p className="text-[10px] text-slate-400">Saving into backend/public/uploads/blog</p>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="w-9 h-9 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
                          <Upload className="w-4 h-4" />
                        </div>
                        <div className="text-left">
                          <p className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                            Choose or Drop Blog Image File
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-orange-500/20 text-orange-400 font-semibold uppercase">Upload</span>
                          </p>
                          <p className="text-[10px] text-slate-400">
                            PNG, JPG, WebP, SVG, AVIF (Max 10MB)
                          </p>
                        </div>
                      </>
                    )}
                  </label>
                  {blogImageUploadSuccess && (
                    <p className="text-[10px] text-emerald-400 mt-1.5 font-medium flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                      <span>{blogImageUploadSuccess}</span>
                    </p>
                  )}
                </div>

                {/* Cover Image Thumbnail Preview */}
                <div className="sm:col-span-4 flex items-center justify-center">
                  {(formData.image || selectedModalItem?.image) ? (
                    <div className="relative group w-full h-20 rounded-xl overflow-hidden border border-slate-800 bg-slate-900 shadow-inner">
                      <img
                        src={formData.image || selectedModalItem?.image}
                        alt="Blog Cover Preview"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600';
                        }}
                      />
                      <div className="absolute inset-0 bg-slate-950/40 flex items-end p-1.5">
                        <span className="text-[9px] font-bold text-white bg-slate-950/80 px-1.5 py-0.5 rounded backdrop-blur-xs truncate max-w-full">
                          {(formData.image || selectedModalItem?.image || '').includes('/uploads/blog/')
                            ? 'Backend File'
                            : 'Preview'}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-20 rounded-xl border border-slate-800 bg-slate-900/40 flex flex-col items-center justify-center text-slate-600 text-[10px]">
                      <ImageIcon className="w-5 h-5 mb-1 opacity-50" />
                      <span>No Image Selected</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Cover Image URL Input & Presets */}
              <div className="space-y-1.5 pt-1 border-t border-slate-800/80">
                <div className="flex items-center justify-between">
                  <label className="block text-[10px] font-bold text-slate-400">
                    Featured Cover Image URL / Path
                  </label>
                  <span className="text-[9px] text-slate-500 font-mono">
                    Auto-populated on upload
                  </span>
                </div>
                <input
                  type="url"
                  value={
                    formData.image !== undefined
                      ? formData.image
                      : selectedModalItem?.image ||
                        'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1200'
                  }
                  onChange={(e) => {
                    setFormData({ ...formData, image: e.target.value });
                    setBlogImageUploadSuccess(null);
                  }}
                  placeholder="http://localhost:8000/uploads/blog/..."
                  className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 outline-none focus:border-orange-500 text-xs font-mono"
                />

                {/* Quick Image Presets */}
                <div className="flex items-center gap-1.5 flex-wrap pt-1">
                  <span className="text-[10px] text-slate-500 font-semibold">Quick image presets:</span>
                  {[
                    { label: 'IT & Code', url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1200' },
                    { label: 'Resume', url: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=1200' },
                    { label: 'Interview', url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1200' },
                    { label: 'Salary/Money', url: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=1200' },
                    { label: 'Govt Exam', url: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=1200' },
                    { label: 'Office/Remote', url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200' },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setFormData({ ...formData, image: preset.url });
                        setBlogImageUploadSuccess(null);
                      }}
                      className="px-2 py-0.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-[10px] font-semibold transition-colors"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Topic Tags */}
            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">
                Topic Tags (Comma-separated)
              </label>
              <input
                type="text"
                defaultValue={
                  Array.isArray(formData.tags || selectedModalItem?.tags)
                    ? (formData.tags || selectedModalItem?.tags).join(', ')
                    : formData.tags || selectedModalItem?.tags || 'IT Jobs, Career Growth, Interview Tips'
                }
                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                placeholder="e.g. React, Full Stack, Salary, Interview Prep"
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:border-orange-500"
              />
            </div>

            {/* Summary / Excerpt */}
            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">
                Short Summary / Lead Excerpt <span className="text-rose-400">*</span>
              </label>
              <textarea
                rows={2}
                required
                defaultValue={formData.summary || selectedModalItem?.summary || ''}
                onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                placeholder="Brief 2-3 sentence overview that appears in search results and social cards..."
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:border-orange-500 resize-none"
              />
            </div>

            {/* Full Markdown Editorial Content */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-[11px] font-bold text-slate-300">
                  Full Article Body Content (Markdown Supported) <span className="text-rose-400">*</span>
                </label>
                <span className="text-[10px] text-slate-500 font-mono">
                  Tip: Use ## for Headings, - for bullets, 1. for lists
                </span>
              </div>
              <textarea
                rows={10}
                required
                defaultValue={formData.content || selectedModalItem?.content || ''}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="## Introduction&#10;&#10;Write your article paragraphs here...&#10;&#10;### Section Subheading&#10;- Actionable bullet item 1&#10;- Actionable bullet item 2&#10;&#10;## Key Takeaways&#10;1. Key point one&#10;2. Key point two"
                className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:border-orange-500 font-mono text-xs leading-relaxed"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-2 pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold flex items-center gap-1.5 shadow-lg shadow-orange-600/30 disabled:opacity-50 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{selectedModalItem ? 'Update & Save Changes' : 'Publish Article Live'}</span>
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* ----------------- DELETE BLOG / CONTENT CONFIRMATION MODAL ----------------- */}
      {(modalType === 'delete_blog' || modalType === 'delete_content') && selectedModalItem && (
        <Modal
          isOpen={true}
          onClose={handleClose}
          title={selectedModalItem.type === 'Blog' ? 'Delete Blog Article' : 'Delete Content Item'}
          subtitle={`Item ID: ${selectedModalItem.id}`}
        >
          <div className="space-y-4 text-xs">
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <h5 className="font-bold text-white text-xs mb-1">Permanent Removal</h5>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  Are you sure you want to permanently delete{' '}
                  <strong className="text-white">"{selectedModalItem.title}"</strong>?
                  {selectedModalItem.type === 'Blog' && (
                    <span>
                      {' '}This will remove the article from the public portal and database. This action cannot be undone.
                    </span>
                  )}
                </p>
              </div>
            </div>

            {selectedModalItem.author && (
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-slate-400">
                <span>Author: <strong className="text-slate-200">{selectedModalItem.author}</strong></span>
                <span>Category: <strong className="text-orange-400">{selectedModalItem.category || 'General'}</strong></span>
                <span>Views: <strong className="text-slate-200">{selectedModalItem.views || 0}</strong></span>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  if (selectedModalItem.type === 'Blog' || modalType === 'delete_blog') {
                    await deleteBlog(selectedModalItem.id);
                    showToast('Blog article deleted successfully!');
                  } else {
                    deleteContentItem(selectedModalItem.id);
                    showToast('Content item deleted successfully!');
                  }
                  handleClose();
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold flex items-center gap-1.5 shadow-lg shadow-rose-600/30 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>Confirm Delete</span>
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* ----------------- GENERIC STATIC CONTENT MODAL (Pages, Banners, FAQs) ----------------- */}
      {(modalType === 'add_content' || modalType === 'edit_content') &&
        navigation.activeSubModule !== 'content_blog' &&
        selectedModalItem?.type !== 'Blog' && (
          <Modal
            isOpen={true}
            onClose={handleClose}
            title={selectedModalItem ? `Edit ${selectedModalItem.type || 'Content'}` : 'Create New Platform Content'}
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const itemPayload = {
                  title: formData.title || selectedModalItem?.title || 'New Content Page',
                  type: formData.type || selectedModalItem?.type || 'Page',
                  status: formData.status || selectedModalItem?.status || 'Published',
                  placement: formData.placement || selectedModalItem?.placement || 'Platform',
                  content: formData.content || selectedModalItem?.content || '',
                  views: formData.views !== undefined ? Number(formData.views) : selectedModalItem?.views || 100,
                };

                if (selectedModalItem && selectedModalItem.id) {
                  updateContentItem(selectedModalItem.id, itemPayload);
                  showToast('Content updated successfully!');
                } else {
                  addContentItem(itemPayload);
                  showToast('Content created successfully!');
                }
                handleClose();
              }}
              className="space-y-4 text-xs"
            >
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">Title / Headline *</label>
                <input
                  type="text"
                  required
                  defaultValue={formData.title || selectedModalItem?.title || ''}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">Type</label>
                  <select
                    defaultValue={formData.type || selectedModalItem?.type || 'Page'}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:border-indigo-500 font-bold"
                  >
                    <option value="Page">Static Page</option>
                    <option value="Banner">Banner</option>
                    <option value="FAQ">FAQ</option>
                    <option value="Testimonial">Testimonial</option>
                    <option value="Announcement">Announcement</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">Status</label>
                  <select
                    defaultValue={formData.status || selectedModalItem?.status || 'Published'}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:border-indigo-500 font-bold"
                  >
                    <option value="Published">Published</option>
                    <option value="Draft">Draft</option>
                    <option value="Scheduled">Scheduled</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">Content Body</label>
                <textarea
                  rows={4}
                  defaultValue={formData.content || selectedModalItem?.content || ''}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
                <button type="button" onClick={handleClose} className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold">
                  Save Content
                </button>
              </div>
            </form>
          </Modal>
        )}
    </>
  );
};
