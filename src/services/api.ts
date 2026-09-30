const API_BASE_URL = (import.meta as any).env?.API_BASE_URL || (import.meta as any).env?.VITE_API_BASE_URL || 'http://localhost:8000/api';

export const sanitizeRupeeSymbol = (obj: any, keyName?: string): any => {
  if (typeof obj === 'string') {
    if (keyName === 'salary' || keyName === 'expectedSalary' || keyName === 'price' || keyName === 'amount') {
      return obj.replace(/\?/g, '₹');
    }
    return obj.replace(/\?(\s*\d)/g, '₹$1');
  }
  if (Array.isArray(obj)) {
    return obj.map((item) => sanitizeRupeeSymbol(item, keyName));
  }
  if (obj !== null && typeof obj === 'object') {
    const sanitized: any = {};
    for (const key of Object.keys(obj)) {
      sanitized[key] = sanitizeRupeeSymbol(obj[key], key);
    }
    return sanitized;
  }
  return obj;
};

export const apiRequest = async <T>(
  endpoint: string,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'GET',
  data?: any
): Promise<T> => {
  const token = localStorage.getItem('kormosathi_admin_token');

  const headers: Record<string, string> = {
    'Accept': 'application/json',
  };

  const isFormData = typeof FormData !== 'undefined' && data instanceof FormData;
  if (!isFormData) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method,
      headers,
      body: data ? (isFormData ? data : JSON.stringify(data)) : undefined,
    });

    if (!response.ok) {
      const errorJson = await response.json().catch(() => null);
      let msg = errorJson?.message || `API Error ${response.status}: ${response.statusText}`;
      if (errorJson?.errors && typeof errorJson.errors === 'object') {
        const errorDetails = Object.values(errorJson.errors)
          .flat()
          .filter(Boolean)
          .join(' ');
        if (errorDetails) {
          msg = errorDetails;
        }
      }
      const errorObj: any = new Error(msg);
      errorObj.status = response.status;
      errorObj.errors = errorJson?.errors;
      throw errorObj;
    }

    const json = await response.json();
    if (json && typeof json === 'object') {
      const authToken = (json as any).token || (json as any).access_token || (json as any).data?.token;
      if (authToken && typeof authToken === 'string') {
        localStorage.setItem('kormosathi_admin_token', authToken);
      }
    }
    return sanitizeRupeeSymbol(json) as T;
  } catch (error) {
    console.warn(`[Laravel API Warning] Failed to reach ${endpoint}. Using state fallback.`, error);
    throw error;
  }
};

// Endpoints mapping standard Laravel API controllers
export const api = {
  // Authentication & Password Management
  login: (data: { email: string; password: string; role?: string }) => apiRequest<{ token?: string; user?: any }>('/login', 'POST', data),
  register: (data: any) => apiRequest<{ token?: string; user?: any }>('/register', 'POST', data),
  forgotPassword: (data: { email: string }) => apiRequest<{ message?: string; status?: string }>('/forgot-password', 'POST', data),
  resetPassword: (data: { email: string; token?: string; password: string; password_confirmation: string }) => apiRequest<{ message?: string; status?: string }>('/reset-password', 'POST', data),
  changePassword: (data: { current_password?: string; password: string; password_confirmation: string }) => apiRequest<{ message?: string; status?: string }>('/change-password', 'POST', data),

  // Users resource & Registration
  getUsers: () => apiRequest('/users'),
  createUser: (data: any) => apiRequest('/users', 'POST', data),
  updateUser: (id: string, data: any) => apiRequest(`/users/${id}`, 'PUT', data),
  deleteUser: (id: string) => apiRequest(`/users/${id}`, 'DELETE'),
  toggleBlockUser: (id: string, reason?: string) => apiRequest(`/users/${id}/block`, 'POST', { reason }),

  // Companies / Employers resource
  getCompanies: () => apiRequest('/companies'),
  createCompany: (data: any) => apiRequest('/companies', 'POST', data),
  updateCompany: (id: string, data: any) => apiRequest(`/companies/${id}`, 'PUT', data),
  deleteCompany: (id: string) => apiRequest(`/companies/${id}`, 'DELETE'),
  verifyCompany: (id: string, status: 'Verified' | 'Rejected') => apiRequest(`/companies/${id}/verify`, 'POST', { status }),

  // Jobs resource
  getJobs: () => apiRequest('/jobs'),
  createJob: (data: any) => apiRequest('/jobs', 'POST', data),
  updateJob: (id: string, data: any) => apiRequest(`/jobs/${id}`, 'PUT', data),
  deleteJob: (id: string) => apiRequest(`/jobs/${id}`, 'DELETE'),
  approveJob: (id: string) => apiRequest(`/jobs/${id}/approve`, 'POST'),
  rejectJob: (id: string, reason: string) => apiRequest(`/jobs/${id}/reject`, 'POST', { reason }),
  boostJob: (id: string) => apiRequest(`/jobs/${id}/boost`, 'POST'),
  renewJob: (id: string) => apiRequest(`/jobs/${id}/renew`, 'POST'),

  // Applications resource & Pipeline
  getApplications: (status?: string, search?: string) => {
    const params = new URLSearchParams();
    if (status && status !== 'app_all') params.append('status', status);
    if (search) params.append('search', search);
    const queryString = params.toString() ? `?${params.toString()}` : '';
    return apiRequest(`/applications${queryString}`);
  },
  getApplicationCounts: () => apiRequest<{
    all: number;
    new: number;
    shortlisted: number;
    interview: number;
    selected: number;
    rejected: number;
  }>('/applications/counts'),
  getApplication: (id: string) => {
    const cleanId = id.replace(/^APP-/, '');
    return apiRequest(`/applications/${cleanId}`);
  },
  createApplication: (data: any) => apiRequest('/applications', 'POST', data),
  updateApplication: (id: string, data: any) => {
    const cleanId = id.replace(/^APP-/, '');
    return apiRequest(`/applications/${cleanId}`, 'POST', data);
  },
  deleteApplication: (id: string) => {
    const cleanId = id.replace(/^APP-/, '');
    return apiRequest(`/applications/${cleanId}`, 'DELETE');
  },
  uploadResume: (file: File) => {
    const formData = new FormData();
    formData.append('resume', file);
    return apiRequest<{ message: string; url: string; fileName: string; filePath: string }>('/applications/upload-resume', 'POST', formData);
  },
  updateApplicationStatus: (id: string, status: string, notes?: string) => {
    const cleanId = id.replace(/^APP-/, '');
    return apiRequest(`/applications/${cleanId}/status`, 'PUT', { status, notes });
  },

  // Master Data resource
  getMasterData: (type: string) => apiRequest(`/master-data/${type}`),
  createMasterData: (type: string, data: any) => apiRequest(`/master-data/${type}`, 'POST', data),
  updateMasterData: (type: string, id: string, data: any) => apiRequest(`/master-data/${type}/${id}`, 'PUT', data),
  deleteMasterData: (type: string, id: string) => apiRequest(`/master-data/${type}/${id}`, 'DELETE'),

  // Blog & Career Articles Dynamic CMS
  getBlogs: (params?: { category?: string; search?: string; status?: string; admin?: boolean; limit?: number }) => {
    const q = new URLSearchParams();
    if (params?.category && params.category !== 'All') q.append('category', params.category);
    if (params?.search) q.append('search', params.search);
    if (params?.status) q.append('status', params.status);
    if (params?.admin) q.append('admin', '1');
    if (params?.limit) q.append('limit', String(params.limit));
    const qs = q.toString() ? `?${q.toString()}` : '';
    return apiRequest<{ status: string; count: number; data: any[] }>(`/blogs${qs}`);
  },
  getBlog: (idOrSlug: string) => apiRequest<{ status: string; data: any; related?: any[] }>(`/blogs/${idOrSlug}`),
  createBlog: (data: any) => apiRequest<{ status: string; message: string; data: any }>('/blogs', 'POST', data),
  updateBlog: (id: string, data: any) => apiRequest<{ status: string; message: string; data: any }>(`/blogs/${id}`, 'PUT', data),
  deleteBlog: (id: string) => apiRequest<{ status: string; message: string }>(`/blogs/${id}`, 'DELETE'),
  getBlogCategories: () => apiRequest<{ status: string; data: { category: string; count: number }[] }>('/blogs/categories'),
  uploadBlogImage: (file: File) => {
    const formData = new FormData();
    formData.append('image', file);
    return apiRequest<{ status: string; message: string; url: string; fileName: string; filePath: string }>('/blogs/upload-image', 'POST', formData);
  },

  // Content resource
  getContent: (type: string) => apiRequest(`/content/${type}`),
  createContent: (type: string, data: any) => apiRequest(`/content/${type}`, 'POST', data),
  updateContent: (type: string, id: string, data: any) => apiRequest(`/content/${type}/${id}`, 'PUT', data),
  deleteContent: (type: string, id: string) => apiRequest(`/content/${type}/${id}`, 'DELETE'),

  // Payments & Plans resource
  getPayments: () => apiRequest('/payments'),
  getPlans: () => apiRequest('/plans'),
  createPlan: (data: any) => apiRequest('/plans', 'POST', data),
  updatePlan: (id: string, data: any) => apiRequest(`/plans/${id}`, 'PUT', data),
  deletePlan: (id: string) => apiRequest(`/plans/${id}`, 'DELETE'),
  processRefund: (id: string, amount: string) => apiRequest(`/payments/${id}/refund`, 'POST', { amount }),

  // Communication resource
  sendNotification: (data: any) => apiRequest('/notifications/broadcast', 'POST', data),
  createTemplate: (data: any) => apiRequest('/templates', 'POST', data),
  getContactMessages: () => apiRequest('/contact-messages'),
  sendContactMessage: async (data: {
    name: string;
    email: string;
    phone?: string;
    subject: string;
    message: string;
    to?: string;
    recipient?: string;
  }) => {
    const payload = {
      ...data,
      recipient_email: 'info@jobkoro.com',
      to: 'info@jobkoro.com',
    };
    try {
      return await apiRequest<{ message?: string; status?: string }>('/contact', 'POST', payload);
    } catch (err: any) {
      if (err?.status === 404 || err?.message?.includes('404')) {
        return await apiRequest<{ message?: string; status?: string }>('/contact-messages', 'POST', payload);
      }
      throw err;
    }
  },
  replyContactMessage: (id: string, message: string) => apiRequest(`/contact-messages/${id}/reply`, 'POST', { message }),

  // Administration resource
  getAdminUsers: () => apiRequest('/admin/users'),
  createAdminUser: (data: any) => apiRequest('/admin/users', 'POST', data),
  updateAdminUser: (id: string, data: any) => apiRequest(`/admin/users/${id}`, 'PUT', data),
  deleteAdminUser: (id: string) => apiRequest(`/admin/users/${id}`, 'DELETE'),
  updateSettings: (settings: any) => apiRequest('/admin/settings', 'POST', settings),
};
