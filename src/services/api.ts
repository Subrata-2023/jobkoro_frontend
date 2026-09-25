// Central REST API service configured for Laravel Backend (http://localhost:8000/api)

//const API_BASE_URL = (import.meta as any).env?.VITE_API_BASE_URL || 'http://localhost:8000/api';
const API_BASE_URL = (import.meta as any).env?.VITE_API_BASE_URL || 'https://api.jobkoro.com/api';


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
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method,
      headers,
      body: data ? JSON.stringify(data) : undefined,
    });

    if (!response.ok) {
      throw new Error(`API Error ${response.status}: ${response.statusText}`);
    }

    const json = await response.json();
    return sanitizeRupeeSymbol(json) as T;
  } catch (error) {
    console.warn(`[Laravel API Warning] Failed to reach ${endpoint}. Using state fallback.`, error);
    throw error;
  }
};

// Endpoints mapping standard Laravel API controllers
export const api = {
  // Users resource & Registration
  getUsers: () => apiRequest('/users'),
  createUser: (data: any) => apiRequest('/register', 'POST', data),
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

  // Applications resource
  getApplications: () => apiRequest('/applications'),
  updateApplicationStatus: (id: string, status: string, notes?: string) =>
    apiRequest(`/applications/${id}/status`, 'PUT', { status, notes }),

  // Master Data resource
  getMasterData: (type: string) => apiRequest(`/master-data/${type}`),
  createMasterData: (type: string, data: any) => apiRequest(`/master-data/${type}`, 'POST', data),
  updateMasterData: (type: string, id: string, data: any) => apiRequest(`/master-data/${type}/${id}`, 'PUT', data),
  deleteMasterData: (type: string, id: string) => apiRequest(`/master-data/${type}/${id}`, 'DELETE'),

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
  replyContactMessage: (id: string, message: string) => apiRequest(`/contact-messages/${id}/reply`, 'POST', { message }),

  // Administration resource
  getAdminUsers: () => apiRequest('/admin/users'),
  createAdminUser: (data: any) => apiRequest('/admin/users', 'POST', data),
  updateAdminUser: (id: string, data: any) => apiRequest(`/admin/users/${id}`, 'PUT', data),
  deleteAdminUser: (id: string) => apiRequest(`/admin/users/${id}`, 'DELETE'),
  updateSettings: (settings: any) => apiRequest('/admin/settings', 'POST', settings),
};
